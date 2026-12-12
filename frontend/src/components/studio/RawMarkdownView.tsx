"use client";

import React from "react";

interface RawMarkdownViewProps {
  content: string;
  isStreaming?: boolean;
  onChange?: (nextMarkdown: string) => void;
}

export function RawMarkdownView({
  content,
  isStreaming = false,
  onChange,
}: RawMarkdownViewProps) {
  if (onChange && !isStreaming) {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[12px] text-muted">
          <label htmlFor="raw-markdown-editor" className="font-medium text-ink">
            Editable README.md source
          </label>
          <span>Changes sync directly to Preview and Diff</span>
        </div>
        <textarea
          id="raw-markdown-editor"
          aria-label="Editable raw README markdown"
          value={content}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="min-h-[420px] w-full resize-y rounded-input border border-hairline bg-grouped p-3.5 font-mono text-[12.5px] leading-[1.6] text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>
    );
  }

  return (
    <pre
      aria-label="Raw README markdown"
      className="min-h-[320px] overflow-x-auto whitespace-pre-wrap break-words rounded-input border border-hairline bg-grouped p-4 font-mono text-[12.5px] leading-[1.6] text-ink"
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
