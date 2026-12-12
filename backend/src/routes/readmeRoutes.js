import { Router } from "express";
import { generateInputSchema, refineInputSchema } from "../utils/validation.js";
import { sanitizePayload } from "../utils/sanitize.js";
import { streamGenerateReadme, streamRefineReadme } from "../services/claudeService.js";
import { mapAnthropicError } from "../middleware/errorHandler.js";

/**
 * Format Zod validation errors into a friendly summary and per-field map.
 */
function formatZodError(zodError) {
  const fields = {};
  for (const issue of zodError.issues) {
    const path = issue.path.join(".") || "form";
    if (!fields[path]) {
      fields[path] = issue.message;
    }
  }
  const firstMessage = zodError.issues[0]?.message || "Please check your inputs and try again.";
  return {
    error: firstMessage,
    fields,
  };
}

/**
 * Configure SSE response headers and return a safe write helper.
 */
function initSseStream(res) {
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  if (typeof res.flushHeaders === "function") {
    res.flushHeaders();
  }

  return (payload) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };
}

/**
 * Create README API router. Accepts optional dependencies for testing.
 */
export function createReadmeRouter(deps = {}) {
  const router = Router();
  const runGenerateStream = deps.streamGenerateReadme || streamGenerateReadme;
  const runRefineStream = deps.streamRefineReadme || streamRefineReadme;

  router.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "readmeforge-backend" });
  });

  router.post("/generate", async (req, res) => {
    const parsed = generateInputSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(formatZodError(parsed.error));
    }

    const sanitizedData = sanitizePayload(parsed.data);
    const abortController = new AbortController();
    req.on("close", () => abortController.abort());

    let headersSent = false;
    let sendEvent = null;

    try {
      await runGenerateStream(
        sanitizedData,
        (chunk) => {
          if (!headersSent) {
            headersSent = true;
            sendEvent = initSseStream(res);
          }
          sendEvent({ markdown: chunk });
        },
        { signal: abortController.signal, client: deps.client }
      );

      if (!headersSent) {
        headersSent = true;
        sendEvent = initSseStream(res);
      }
      sendEvent({ done: true });
      return res.end();
    } catch (error) {
      if (abortController.signal.aborted) {
        if (!res.writableEnded) res.end();
        return;
      }

      const mapped = mapAnthropicError(error);
      if (!headersSent) {
        return res.status(mapped.status).json({ error: mapped.message });
      }

      sendEvent?.({ error: mapped.message });
      return res.end();
    }
  });

  router.post("/refine", async (req, res) => {
    const parsed = refineInputSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(formatZodError(parsed.error));
    }

    const sanitizedData = sanitizePayload(parsed.data);
    const abortController = new AbortController();
    req.on("close", () => abortController.abort());

    let headersSent = false;
    let sendEvent = null;

    try {
      await runRefineStream(
        sanitizedData,
        (chunk) => {
          if (!headersSent) {
            headersSent = true;
            sendEvent = initSseStream(res);
          }
          sendEvent({ markdown: chunk });
        },
        { signal: abortController.signal, client: deps.client }
      );

      if (!headersSent) {
        headersSent = true;
        sendEvent = initSseStream(res);
      }
      sendEvent({ done: true });
      return res.end();
    } catch (error) {
      if (abortController.signal.aborted) {
        if (!res.writableEnded) res.end();
        return;
      }

      const mapped = mapAnthropicError(error);
      if (!headersSent) {
        return res.status(mapped.status).json({ error: mapped.message });
      }

      sendEvent?.({ error: mapped.message });
      return res.end();
    }
  });

  return router;
}
