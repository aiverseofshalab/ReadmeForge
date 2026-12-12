"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, GitBranch, Lock, Star } from "lucide-react";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { EXAMPLE_FORM_DATA } from "@/lib/example-data";
import { buildTemplateDraftMarkdown } from "@/lib/templates";

export function Hero() {
  const heroMarkdown = useMemo(
    () => buildTemplateDraftMarkdown(EXAMPLE_FORM_DATA, "professional-portfolio"),
    []
  );

  return (
    <section className="py-20 lg:py-[120px]">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-control border border-hairline bg-surface px-2.5 py-1 text-[12px] font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>GitHub Profile README Studio</span>
            </div>

            <h1 className="mt-6 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[48px] lg:text-[54px] lg:leading-[58px]">
              Your GitHub Profile. Professionally Crafted.
            </h1>

            <p className="mt-5 text-[16px] leading-[26px] text-muted">
              ReadmeForge helps developers turn real projects, categorized
              skills, and milestones into structured GitHub profile README.md
              files ready to commit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>Build My README</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href="#templates"
                className="inline-flex h-11 items-center justify-center rounded-control border border-hairline bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:bg-subtleBg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Explore Templates
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-5 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.75} aria-hidden="true" />
                Free to use
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.75} aria-hidden="true" />
                No account required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-subtle" strokeWidth={1.5} aria-hidden="true" />
                Saved locally in browser
              </span>
            </div>
          </div>

          {/* Right column: realistic full-scale GitHub profile README preview */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[14px] border border-hairline bg-surface shadow-window">
              {/* GitHub-like repository header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtleBg px-4 py-2.5">
                <div className="flex items-center gap-2 text-[12px]">
                  <GitBranch className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono font-medium text-ink">
                    aaravmehta / aaravmehta / README.md
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                    Profile README
                  </span>
                  <span className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink">
                    Public
                  </span>
                </div>
              </div>

              {/* Real rendered README preview */}
              <div className="max-h-[460px] overflow-y-auto p-5 sm:p-6">
                <MarkdownPreview content={heroMarkdown} />

                {/* Clean GitHub stats footer strip */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-hairline pt-4 sm:grid-cols-2">
                  <div className="rounded-[8px] border border-hairline bg-subtleBg/50 p-3">
                    <div className="text-[11px] font-semibold text-ink">
                      GitHub Stats
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                      <div>
                        <div className="font-mono font-semibold text-ink">412</div>
                        <div className="text-muted">Commits</div>
                      </div>
                      <div>
                        <div className="font-mono font-semibold text-ink">38</div>
                        <div className="text-muted">PRs</div>
                      </div>
                      <div>
                        <div className="font-mono font-semibold text-ink">184</div>
                        <div className="text-muted">Stars</div>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[8px] border border-hairline bg-subtleBg/50 p-3">
                    <div className="text-[11px] font-semibold text-ink">
                      Contribution Streak
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <div className="font-mono font-semibold text-accentInk">24 days</div>
                        <div className="text-muted">Current</div>
                      </div>
                      <div>
                        <div className="font-mono font-semibold text-ink">61 days</div>
                        <div className="text-muted">Longest</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
