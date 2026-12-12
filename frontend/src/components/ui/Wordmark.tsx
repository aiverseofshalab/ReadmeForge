import React from "react";

interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="16"
          height="16"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M6 7H14M6 10.5H11.5M6 14H9.5"
          stroke="#2F5BEA"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
        ReadmeForge
      </span>
    </span>
  );
}
