"use client";

import React, { useMemo } from "react";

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
  const lines = useMemo(() => content.split("\n"), [content]);
  const lineCount = lines.length;
  const charCount = content.length;

  if (onChange && !isStreaming) {
    return (
      <div className="overflow-hidden rounded-[10px] border border-hairline bg-grouped focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
        {/* Code editor status bar */}
        <div className="flex items-center justify-between border-b border-hairline bg-subtleBg px-3.5 py-2 text-[11.5px] text-muted">
          <label
            htmlFor="raw-markdown-editor"
            className="font-mono font-medium text-ink"
          >
            README.md
          </label>
          <span className="font-mono">
            {lineCount} lines · {charCount} chars · UTF-8
          </span>
        </div>

        <div className="flex max-h-[500px] overflow-auto">
          {/* Line number gutter */}
          <div
            aria-hidden="true"
            className="select-none border-r border-hairline bg-subtleBg/60 px-2.5 py-3.5 text-right font-mono text-[12px] leading-[1.65] text-subtle"
          >
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>

          <textarea
            id="raw-markdown-editor"
            aria-label="Editable raw README markdown"
            value={content}
            onChange={(e) => onChange(e.target.value)}
            spellCheck={false}
            rows={Math.max(18, Math.min(32, lineCount + 2))}
            className="w-full flex-1 resize-none bg-transparent p-3.5 font-mono text-[12.5px] leading-[1.65] text-ink focus:outline-none"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[10px] border border-hairline bg-grouped">
      <div className="flex items-center justify-between border-b border-hairline bg-subtleBg px-3.5 py-2 text-[11.5px] text-muted">
        <span className="font-mono font-medium text-ink">README.md</span>
        <span className="font-mono">
          {lineCount} lines · {isStreaming ? "Streaming..." : `${charCount} chars`}
        </span>
      </div>
      <pre
        aria-label="Raw README markdown"
        className="min-h-[320px] overflow-x-auto whitespace-pre-wrap break-words p-4 font-mono text-[12.5px] leading-[1.65] text-ink"
      >
        <code>{content}</code>
        {isStreaming && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-3.5 w-1.5 animate-pulse rounded-sm bg-accent align-middle"
          />
        )}
      </pre>
    </div>
  );
}
