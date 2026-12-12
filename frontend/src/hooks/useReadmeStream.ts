"use client";

import { useCallback, useRef, useState } from "react";
import type { ReadmeFormData } from "@/types/readme";
import { streamGenerateReadme, streamRefineReadme } from "@/lib/api";

export type StreamStatus = "idle" | "connecting" | "streaming" | "done" | "error";

export function useReadmeStream() {
  const [markdown, setMarkdown] = useState("");
  const [previousMarkdown, setPreviousMarkdown] = useState("");
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus((curr) =>
      curr === "connecting" || curr === "streaming" ? "done" : curr
    );
  }, []);

  const generate = useCallback(
    async (formData: ReadmeFormData) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setMarkdown((curr) => {
        if (curr.trim()) setPreviousMarkdown(curr);
        return "";
      });
      setErrorMessage(null);
      setStatus("connecting");

      let accumulated = "";
      let firstTokenSeen = false;

      await streamGenerateReadme(
        formData,
        {
          onChunk: (chunk) => {
            if (!firstTokenSeen) {
              firstTokenSeen = true;
              setStatus("streaming");
            }
            accumulated += chunk;
            setMarkdown(accumulated);
          },
          onDone: () => {
            setStatus("done");
          },
          onError: (msg) => {
            setErrorMessage(msg);
            setStatus("error");
          },
        },
        controller.signal
      );
    },
    []
  );

  const refine = useCallback(
    async (instruction: string) => {
      if (!markdown.trim()) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const snapshot = markdown;
      setPreviousMarkdown(snapshot);
      setMarkdown("");
      setErrorMessage(null);
      setStatus("connecting");

      let accumulated = "";
      let firstTokenSeen = false;

      await streamRefineReadme(
        snapshot,
        instruction,
        {
          onChunk: (chunk) => {
            if (!firstTokenSeen) {
              firstTokenSeen = true;
              setStatus("streaming");
            }
            accumulated += chunk;
            setMarkdown(accumulated);
          },
          onDone: () => {
            setStatus("done");
          },
          onError: (msg) => {
            if (!accumulated) {
              setMarkdown(snapshot);
            }
            setErrorMessage(msg);
            setStatus("error");
          },
        },
        controller.signal
      );
    },
    [markdown]
  );

  const resetResult = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMarkdown("");
    setPreviousMarkdown("");
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  return {
    markdown,
    previousMarkdown,
    setMarkdown,
    status,
    errorMessage,
    generate,
    refine,
    cancel,
    resetResult,
  };
}
