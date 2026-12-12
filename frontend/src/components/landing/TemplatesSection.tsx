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
  type ReadmeTemplateSpec,
} from "@/lib/templates";
import { motionConfig } from "@/lib/design-tokens";
import type { ReadmeTemplateId } from "@/types/readme";

/**
 * Distinct miniature layout thumbnail per template so users see six visibly
 * different structures at a glance before inspecting the full output below.
 */
function TemplateStructureMini({ tpl }: { tpl: ReadmeTemplateSpec }) {
  if (tpl.id === "minimal-developer") {
    return (
      <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
        <div className="font-semibold text-ink"># Aarav Mehta</div>
        <div className="text-muted">Software Engineer · Bengaluru</div>
        <div className="border-t border-hairline pt-1.5 font-mono text-[9px] text-ink">
          `TypeScript` `Go` `Python`
        </div>
        <div className="text-muted">• PulseQueue — Distributed queue</div>
      </div>
    );
  }

  if (tpl.id === "professional-portfolio") {
    return (
      <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
        <div className="rounded bg-[#0B2545] px-2 py-1.5 text-white">
          <div className="font-semibold">Aarav Mehta</div>
          <div className="text-[9px] text-[#93C5FD]">Software Engineer</div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          <div className="rounded border border-hairline bg-surface p-1.5 text-[9px] text-ink">
            PulseQueue
          </div>
          <div className="rounded border border-hairline bg-surface p-1.5 text-[9px] text-ink">
            TraceLens
          </div>
        </div>
      </div>
    );
  }

  if (tpl.id === "open-source") {
    return (
      <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
        <div className="font-semibold text-ink">Aarav · Open Source</div>
        <div className="border-l-2 border-accent pl-2 text-[9px] text-muted">
          Maintaining OSS developer tools
        </div>
        <div className="rounded border border-hairline bg-surface px-2 py-1 font-mono text-[9px] text-ink">
          | Area | Stack |
        </div>
      </div>
    );
  }

  if (tpl.id === "student-fresher") {
    return (
      <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
        <div className="font-semibold text-ink">Hi, I&apos;m Aarav</div>
        <div className="rounded border border-hairline bg-surface px-2 py-1 text-[9px] text-ink">
          Education: B.Tech CS · NIT Surathkal
        </div>
        <div className="rounded bg-subtleBg px-2 py-1 font-mono text-[9px] text-muted">
          const learningAndGoals = &#123; ... &#125;
        </div>
      </div>
    );
  }

  if (tpl.id === "technical-specialist") {
    return (
      <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
        <div className="font-semibold text-ink">Systems & Architecture</div>
        <div className="grid grid-cols-2 gap-1 font-mono text-[9px]">
          <div className="border border-hairline bg-surface px-1.5 py-0.5 text-muted">
            Backend
          </div>
          <div className="border border-hairline bg-surface px-1.5 py-0.5 text-ink">
            Go, FastAPI
          </div>
          <div className="border border-hairline bg-surface px-1.5 py-0.5 text-muted">
            Data
          </div>
          <div className="border border-hairline bg-surface px-1.5 py-0.5 text-ink">
            PostgreSQL
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1.5 rounded-[8px] border border-hairline bg-canvas p-2.5 text-[10px]">
      <div className="font-semibold text-ink">Aarav Mehta · Builder</div>
      <div className="rounded border border-hairline bg-surface px-2 py-1 text-[9px] text-ink">
        Products & Ventures Table
      </div>
      <div className="flex justify-between font-mono text-[9px] text-muted">
        <span>PulseQueue (live)</span>
        <span>Go, Redis</span>
      </div>
    </div>
  );
}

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
              Templates gallery
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Six distinct README structures built for real GitHub profiles.
            </h2>
            <p className="mt-2 text-[15px] leading-[24px] text-muted">
              Each template changes section order, formatting primitives, and
              content hierarchy. Select any template below to inspect its full
              rendered output.
            </p>
          </div>
        </div>

        {/* 6 distinct miniature gallery cards */}
        <div
          role="radiogroup"
          aria-label="README layout templates"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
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
                className={`flex flex-col justify-between rounded-card border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? "border-accent bg-surface shadow-card"
                    : "border-hairline bg-surface/70 hover:bg-surface"
                }`}
              >
                <div>
                  <TemplateStructureMini tpl={tpl} />

                  <div className="mt-3.5 flex items-center justify-between gap-2">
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
                      {tpl.layoutTag}
                    </span>
                  </div>

                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                    {tpl.description}
                  </p>
                </div>

                <div className="mt-3 border-t border-hairline pt-2.5 text-[11px] text-subtle">
                  {tpl.audience}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live output inspector for selected template */}
        <div className="mt-6 overflow-hidden rounded-card border border-hairline bg-surface shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-subtleBg/60 px-5 py-3.5">
            <div>
              <div className="text-[15px] font-semibold text-ink">
                {activeTemplate.name} — Full Output
              </div>
              <div className="mt-0.5 text-[12px] text-muted">
                {activeTemplate.sections.join(" → ")}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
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
                className="inline-flex h-8 items-center gap-1.5 rounded-control bg-accent px-3.5 text-[12.5px] font-medium text-white transition-opacity hover:opacity-95"
              >
                <span>Use {activeTemplate.name}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="max-h-[520px] overflow-y-auto p-5 sm:p-7">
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
                  <pre className="whitespace-pre-wrap rounded-[8px] border border-hairline bg-subtleBg p-4 font-mono text-[12.5px] leading-[1.6] text-ink">
                    {previewMarkdown}
                  </pre>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
