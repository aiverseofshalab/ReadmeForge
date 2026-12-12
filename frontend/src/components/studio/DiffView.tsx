"use client";

import React, { useMemo } from "react";

interface DiffViewProps {
  previous: string;
  current: string;
}

interface DiffLine {
  type: "added" | "removed" | "context";
  text: string;
}

/**
 * Compute a concise line-by-line diff between two markdown strings.
 */
function computeLineDiff(previous: string, current: string): DiffLine[] {
  const prevLines = previous.split("\n");
  const currLines = current.split("\n");

  const m = prevLines.length;
  const n = currLines.length;

  // Guard against overly huge DP tables; fallback to simple comparison if > 400 lines
  if (m * n > 160000) {
    const result: DiffLine[] = [];
    const maxLen = Math.max(m, n);
    for (let i = 0; i < maxLen; i++) {
      if (prevLines[i] === currLines[i]) {
        if (currLines[i] !== undefined) {
          result.push({ type: "context", text: currLines[i] });
        }
      } else {
        if (prevLines[i] !== undefined) {
          result.push({ type: "removed", text: prevLines[i] });
        }
        if (currLines[i] !== undefined) {
          result.push({ type: "added", text: currLines[i] });
        }
      }
    }
    return result;
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0)
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (prevLines[i] === currLines[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const diff: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (prevLines[i] === currLines[j]) {
      diff.push({ type: "context", text: prevLines[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      diff.push({ type: "removed", text: prevLines[i] });
      i++;
    } else {
      diff.push({ type: "added", text: currLines[j] });
      j++;
    }
  }
  while (i < m) {
    diff.push({ type: "removed", text: prevLines[i++] });
  }
  while (j < n) {
    diff.push({ type: "added", text: currLines[j++] });
  }

  return diff;
}

export function DiffView({ previous, current }: DiffViewProps) {
  const lines = useMemo(
    () => (previous.trim() ? computeLineDiff(previous, current) : []),
    [previous, current]
  );

  if (!previous.trim()) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-input border border-dashed border-hairline bg-subtleBg/40 p-6 text-center">
        <p className="text-[14px] font-medium text-ink">No previous version</p>
        <p className="mt-1 max-w-xs text-[12px] text-muted">
          Regenerate or apply a Refine instruction to compare line changes
          against your earlier README.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-input border border-hairline bg-subtleBg font-mono text-[12px] leading-[1.6]">
      {lines.map((line, index) => {
        if (line.type === "added") {
          return (
            <div
              key={`${index}-a`}
              className="flex gap-3 bg-success/10 px-3 py-0.5 text-ink"
            >
              <span className="select-none text-success">+</span>
              <span className="whitespace-pre-wrap break-words">{line.text || " "}</span>
            </div>
          );
        }
        if (line.type === "removed") {
          return (
            <div
              key={`${index}-r`}
              className="flex gap-3 bg-danger/10 px-3 py-0.5 text-muted line-through"
            >
              <span className="select-none text-danger">-</span>
              <span className="whitespace-pre-wrap break-words">{line.text || " "}</span>
            </div>
          );
        }
        return (
          <div key={`${index}-c`} className="flex gap-3 px-3 py-0.5 text-muted">
            <span className="select-none opacity-40"> </span>
            <span className="whitespace-pre-wrap break-words">{line.text || " "}</span>
          </div>
        );
      })}
    </div>
  );
}
