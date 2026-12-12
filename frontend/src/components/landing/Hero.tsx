"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const STREAMING_LINES = [
  "### About Me",
  "Software Engineer in Bengaluru building low-latency Go services and Next.js interfaces.",
  "",
  "### Featured Projects",
  "- **PulseQueue** (`Go`, `Redis`, `Docker`) — Distributed job queue with dead-letter retries.",
  "- **TraceLens** (`TypeScript`, `Next.js`, `PostgreSQL`) — OpenTelemetry span flamegraph viewer.",
];

const FULL_DEMO_TEXT = STREAMING_LINES.join("\n");

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [charCount, setCharCount] = useState(
    prefersReducedMotion ? FULL_DEMO_TEXT.length : 48
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(FULL_DEMO_TEXT.length);
      return;
    }

    const timer = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= FULL_DEMO_TEXT.length) {
          return 36;
        }
        return prev + 2;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const typedMarkdown = FULL_DEMO_TEXT.slice(0, charCount);

  return (
    <section className="py-16 lg:py-[120px]">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <h1 className="text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[48px] lg:text-[56px] lg:leading-[60px]">
              GitHub profile READMEs that read like a portfolio, not a template.
            </h1>

            <p className="mt-5 text-[16px] leading-[26px] text-muted">
              Turn your real projects, technical stack, and milestones into a
              clean README.md with live preview, strict accuracy, and instant
              export.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>Open builder</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href="#before-after"
                className="inline-flex h-11 items-center justify-center rounded-control border border-hairline bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:bg-subtleBg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Compare output
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-[12px] text-muted">
              <Lock className="h-3.5 w-3.5 text-subtle" strokeWidth={1.5} aria-hidden="true" />
              <span>Free. No account. Your data stays in your browser.</span>
            </p>
          </div>

          {/* Right column: real framed product window */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-card border border-hairline bg-surface shadow-window">
              {/* App chrome bar */}
              <div className="flex h-10 items-center justify-between border-b border-hairline bg-subtleBg px-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                  <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                  <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                  <span className="ml-2 font-mono text-[12px] text-muted">
                    aaravmehta / README.md
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-muted border border-hairline">
                    <Check className="h-3 w-3 text-success" strokeWidth={2} aria-hidden="true" />
                    Saved
                  </span>
                </div>
              </div>

              {/* Split builder preview */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Mini form side */}
                <div className="border-b border-hairline bg-canvas/50 p-4 md:col-span-5 md:border-b-0 md:border-r">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
                      Workspace
                    </span>
                    <span className="text-[11px] font-medium text-accentInk">
                      Step 3 of 6
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Full name
                      </div>
                      <div className="flex h-8 items-center rounded-[6px] border border-hairline bg-surface px-2.5 text-[12px] text-ink">
                        Aarav Mehta
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Target role
                      </div>
                      <div className="flex h-8 items-center rounded-[6px] border border-hairline bg-surface px-2.5 text-[12px] text-ink">
                        Software Engineer
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Selected stack
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {["Go", "TypeScript", "Next.js", "Redis"].map((item) => (
                          <span
                            key={item}
                            className="rounded border border-hairline bg-surface px-1.5 py-0.5 text-[11px] font-medium text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Theme
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="flex h-7 items-center gap-1.5 rounded-[6px] border border-accent bg-surface px-2 text-[11px] font-medium text-ink">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#0B2545]" />
                          Navy
                        </div>
                        <div className="flex h-7 items-center gap-1.5 rounded-[6px] border border-hairline bg-surface px-2 text-[11px] text-muted">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#18181B]" />
                          Mono
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini live README output side */}
                <div className="p-4 md:col-span-7">
                  <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2">
                    <div className="flex items-center gap-3 text-[12px]">
                      <span className="font-medium text-ink">Preview</span>
                      <span className="text-muted">Markdown</span>
                    </div>
                    <span className="font-mono text-[11px] text-accentInk">
                      Streaming
                    </span>
                  </div>

                  {/* Banner preview */}
                  <div className="rounded-[8px] bg-[#0B2545] px-4 py-3 text-white">
                    <div className="text-[15px] font-semibold tracking-[-0.01em]">
                      Aarav Mehta
                    </div>
                    <div className="text-[11px] text-[#93C5FD]">
                      Software Engineer · Bengaluru, India
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="rounded bg-[#13315C] px-2 py-0.5 font-mono text-[10px] text-[#E0F2FE]">
                      Open to Work
                    </span>
                    <span className="rounded border border-hairline bg-subtleBg px-2 py-0.5 font-mono text-[10px] text-muted">
                      github.com/aaravmehta
                    </span>
                  </div>

                  {/* Subtle typing preview */}
                  <pre className="mt-3 min-h-[144px] whitespace-pre-wrap rounded-[8px] border border-hairline bg-subtleBg p-3 font-mono text-[11.5px] leading-[1.6] text-ink">
                    {typedMarkdown}
                    {!prefersReducedMotion && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-3.5 w-[2px] bg-accent align-middle"
                      />
                    )}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
