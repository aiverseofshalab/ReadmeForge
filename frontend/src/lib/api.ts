import type { ReadmeFormData } from "@/types/readme";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:4000";

interface StreamCallbacks {
  onChunk: (chunk: string) => void;
  onDone: () => void;
  onError: (message: string) => void;
}

/**
 * Consume an SSE stream of `{ markdown }`, `{ done }`, or `{ error }` JSON frames.
 */
async function consumeSseResponse(
  response: Response,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
) {
  if (!response.ok) {
    let errorMessage = "Unable to reach the generation service. Please try again.";
    try {
      const json = await response.json();
      if (json?.error && typeof json.error === "string") {
        errorMessage = json.error;
      }
    } catch {
      if (response.status === 429) {
        errorMessage = "You have made too many requests. Please wait a minute and try again.";
      }
    }
    callbacks.onError(errorMessage);
    return;
  }

  if (!response.body) {
    callbacks.onError("Streaming response was empty. Please try again.");
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      if (signal?.aborted) break;
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const frames = buffer.split("\n\n");
      buffer = frames.pop() || "";

      for (const frame of frames) {
        const lines = frame.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr);
            if (typeof payload.markdown === "string") {
              callbacks.onChunk(payload.markdown);
            } else if (payload.error) {
              callbacks.onError(String(payload.error));
              return;
            } else if (payload.done) {
              callbacks.onDone();
              return;
            }
          } catch {
            // Ignore malformed partial frames
          }
        }
      }
    }
    callbacks.onDone();
  } catch (err) {
    if (signal?.aborted) return;
    const message =
      err instanceof Error ? err.message : "Connection interrupted while streaming.";
    callbacks.onError(message);
  }
}

/**
 * Stream initial README generation from /api/generate.
 */
export async function streamGenerateReadme(
  formData: ReadmeFormData,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
) {
  const payload = {
    ...formData,
    contact: {
      ...formData.contact,
      otherLinks: formData.contact.otherLinks
        .filter((item) => item.label.trim() && item.url.trim())
        .map(({ label, url }) => ({ label: label.trim(), url: url.trim() })),
    },
  };

  const response = await fetch(`${API_BASE_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });

  await consumeSseResponse(response, callbacks, signal);
}

/**
 * Stream README refinement from /api/refine.
 */
export async function streamRefineReadme(
  currentMarkdown: string,
  instruction: string,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
) {
  const response = await fetch(`${API_BASE_URL}/api/refine`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentMarkdown, instruction }),
    signal,
  });

  await consumeSseResponse(response, callbacks, signal);
}
