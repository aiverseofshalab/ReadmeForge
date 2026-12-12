"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

interface MarkdownPreviewProps {
  content: string;
  isStreaming?: boolean;
}

export function MarkdownPreview({
  content,
  isStreaming = false,
}: MarkdownPreviewProps) {
  return (
    <div className="gh-markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
        {content}
      </ReactMarkdown>
      {isStreaming && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-accent align-middle"
        />
      )}
    </div>
  );
}
