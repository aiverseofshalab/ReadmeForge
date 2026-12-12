"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { EXAMPLE_FORM_DATA } from "@/lib/example-data";
import {
  buildTemplateDraftMarkdown,
  README_TEMPLATES,
} from "@/lib/templates";
import { motionConfig } from "@/lib/design-tokens";
import type { ReadmeTemplateId } from "@/types/readme";

export function TemplatesSection() {
  const [selectedId, setSelectedId] = useState<ReadmeTemplateId>(
    "professional-portfolio"
  );
  const [viewTab, setViewTab] = useState<"preview" | "markdown">("preview");

  const activeTemplate = useMemo(
    () =>
      README_TEMPLATES.find((t) => t.id === selectedId) ?? README_TEMPLATES[0],
    [selectedId]
  );

  const previewMarkdown = useMemo(
    () => buildTemplateDraftMarkdown(EXAMPLE_FORM_DATA, selectedId),
    [selectedId]
  );

  return (
    <section
      id="templates"
      className="border-t border-hairline py-20 lg:py-[112px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
              Templates
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Six distinct README structures for different career stages.
            </h2>
            <p className="mt-2 text-[15px] leading-[24px] text-muted">
              Select a template to inspect its section order and layout before
              opening the builder.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 6 structural template cards */}
          <div
            role="radiogroup"
            aria-label="README layout templates"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {README_TEMPLATES.map((tpl) => {
              const active = tpl.id === selectedId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedId(tpl.id)}
                  className={`flex flex-col rounded-card border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? "border-accent bg-surface shadow-card"
                      : "border-hairline bg-surface/60 hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-ink">
                      {tpl.name}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                        active
                          ? "bg-accent/10 text-accentInk"
                          : "bg-subtleBg text-muted"
                      }`}
                    >
                      {tpl.audience}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                    {tpl.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live structural preview */}
          <div className="flex flex-col overflow-hidden rounded-card border border-hairline bg-surface shadow-card lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-subtleBg/60 px-4 py-3">
              <div>
                <div className="text-[14px] font-semibold text-ink">
                  {activeTemplate.name}
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  Structure: {activeTemplate.sections.join(" → ")}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-control border border-hairline bg-subtleBg p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewTab("preview")}
                    className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                      viewTab === "preview"
                        ? "border border-hairline bg-surface text-ink shadow-card"
                        : "text-muted"
                    }`}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab("markdown")}
                    className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                      viewTab === "markdown"
                        ? "border border-hairline bg-surface text-ink shadow-card"
                        : "text-muted"
                    }`}
                  >
                    Markdown
                  </button>
                </div>

                <Link
                  href={`/builder?template=${activeTemplate.id}&example=1`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-control bg-accent px-3 text-[12px] font-medium text-white transition-opacity hover:opacity-95"
                >
                  <span>Use template</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="max-h-[540px] flex-1 overflow-y-auto p-5 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${selectedId}-${viewTab}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{
                    duration: motionConfig.durationFast,
                    ease: motionConfig.easeOut,
                  }}
                >
                  {viewTab === "preview" ? (
                    <MarkdownPreview content={previewMarkdown} />
                  ) : (
                    <pre className="whitespace-pre-wrap rounded-[8px] border border-hairline bg-subtleBg p-4 font-mono text-[12px] leading-[1.6] text-ink">
                      {previewMarkdown}
                    </pre>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
