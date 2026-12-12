"use client";

import React from "react";

interface RawMarkdownViewProps {
  content: string;
  isStreaming?: boolean;
}

export function RawMarkdownView({
  content,
  isStreaming = false,
}: RawMarkdownViewProps) {
  return (
    <pre
      aria-label="Raw README markdown"
      className="min-h-[320px] overflow-x-auto whitespace-pre-wrap break-words rounded-input border border-hairline bg-grouped p-4 font-mono text-[13px] leading-[1.6] text-ink"
    >
      <code>{content}</code>
      {isStreaming && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-3.5 w-1.5 animate-pulse rounded-sm bg-accent align-middle"
        />
      )}
    </pre>
  );
}
