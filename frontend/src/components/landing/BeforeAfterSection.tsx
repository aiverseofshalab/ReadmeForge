"use client";

import React from "react";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { DEMO_MARKDOWN_PREVIEW } from "@/lib/example-data";

const PLAIN_DEFAULT_README = `### Hi there

My name is Aarav and I am a developer.

- I am currently working on web apps
- I am currently learning backend engineering
- Reach me at my email
- Fun fact: I like coffee`;

export function BeforeAfterSection() {
  return (
    <section
      id="before-after"
      className="border-t border-hairline py-20 lg:py-[120px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
            Before and after
          </p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            Replace generic starter bullets with verifiable engineering proof.
          </h2>
          <p className="mt-3 text-[16px] leading-[26px] text-muted">
            Side-by-side comparison between GitHub&apos;s default profile
            starter text and a ReadmeForge output built strictly from your
            inputs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Before */}
          <div className="flex flex-col overflow-hidden rounded-card border border-hairline bg-subtleBg/60 lg:col-span-5">
            <div className="flex h-10 items-center justify-between border-b border-hairline px-4">
              <span className="text-[13px] font-medium text-muted">
                Default starter README
              </span>
              <span className="rounded border border-hairline bg-surface px-2 py-0.5 text-[11px] text-subtle">
                Before
              </span>
            </div>
            <div className="flex-1 p-5">
              <pre className="whitespace-pre-wrap font-mono text-[13px] leading-[1.65] text-muted">
                {PLAIN_DEFAULT_README}
              </pre>
            </div>
          </div>

          {/* After */}
          <div className="flex flex-col overflow-hidden rounded-card border border-hairline bg-surface shadow-card lg:col-span-7">
            <div className="flex h-10 items-center justify-between border-b border-hairline px-4">
              <span className="text-[13px] font-medium text-ink">
                Generated with ReadmeForge
              </span>
              <span className="rounded bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accentInk">
                After
              </span>
            </div>
            <div className="max-h-[420px] overflow-y-auto p-5 sm:p-6">
              <MarkdownPreview content={DEMO_MARKDOWN_PREVIEW} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
