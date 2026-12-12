"use client";

import React, { useState } from "react";
import { InsetCard } from "@/components/ui/InsetCard";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { DEMO_MARKDOWN_PREVIEW } from "@/lib/example-data";

type DemoTab = "preview" | "raw";

export function LivePreviewCard() {
  const [tab, setTab] = useState<DemoTab>("preview");

  return (
    <section
      aria-label="Sample generated README"
      className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-20"
    >
      <InsetCard padding="none" className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-hairline bg-grouped px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-subtle/40" aria-hidden="true" />
            <span className="text-[13px] font-medium text-muted">
              aaravmehta / README.md
            </span>
          </div>

          <div className="w-full sm:w-52">
            <SegmentedControl
              size="sm"
              ariaLabel="Sample README view mode"
              value={tab}
              onChange={setTab}
              options={[
                { value: "preview", label: "Preview" },
                { value: "raw", label: "Markdown" },
              ]}
            />
          </div>
        </div>

        <div className="max-h-[460px] overflow-y-auto p-5 sm:p-8">
          {tab === "preview" ? (
            <MarkdownPreview content={DEMO_MARKDOWN_PREVIEW} />
          ) : (
            <pre className="overflow-x-auto rounded-input bg-grouped p-4 font-mono text-[12.5px] leading-relaxed text-ink border border-hairline">
              <code>{DEMO_MARKDOWN_PREVIEW}</code>
            </pre>
          )}
        </div>
      </InsetCard>
    </section>
  );
}
