"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { README_TEMPLATES } from "@/lib/templates";

export function BentoSection() {
  const [selectedTpl, setSelectedTpl] = useState(README_TEMPLATES[0]);
  const [rawSnippet, setRawSnippet] = useState(
    "### PulseQueue\nDistributed Go task queue with Redis dead-letter retries."
  );
  const [viewMode, setViewMode] = useState<"preview" | "raw">("preview");
  const [refineText, setRefineText] = useState("Make project bullets shorter");
  const [refined, setRefined] = useState(false);
  const [widgets, setWidgets] = useState({
    stats: true,
    streak: true,
    typing: true,
    openToWork: true,
  });

  return (
    <section id="product" className="border-t border-hairline py-20 lg:py-[112px]">
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
            Product
          </p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            Built as a complete README authoring workspace.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. AI-powered README generation (5 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-5">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                AI-powered README generation
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Streams structured Markdown over SSE using only the facts you
                provide.
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-[8px] border border-hairline bg-subtleBg">
              <div className="h-[2px] w-full bg-hairline">
                <div className="h-full w-3/4 bg-accent" />
              </div>
              <div className="space-y-1.5 p-3 font-mono text-[12px]">
                <div className="text-muted">POST /api/generate · 200 SSE</div>
                <div className="text-ink">### Featured Projects</div>
                <div className="text-muted">- PulseQueue (`Go`, `Redis`)</div>
              </div>
            </div>
          </div>

          {/* 2. Live preview (7 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">
                  Live preview
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  Inspect GitHub-flavored tables, badges, and code blocks in real
                  time.
                </p>
              </div>

              <div className="inline-flex rounded-control border border-hairline bg-subtleBg p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    viewMode === "preview"
                      ? "border border-hairline bg-surface text-ink shadow-card"
                      : "text-muted"
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("raw")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    viewMode === "raw"
                      ? "border border-hairline bg-surface text-ink shadow-card"
                      : "text-muted"
                  }`}
                >
                  Markdown
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-[8px] border border-hairline bg-subtleBg p-3.5">
              {viewMode === "preview" ? (
                <MarkdownPreview content={rawSnippet} />
              ) : (
                <pre className="font-mono text-[12px] text-ink whitespace-pre-wrap">
                  {rawSnippet}
                </pre>
              )}
            </div>
          </div>

          {/* 3. Multiple professional templates (7 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-7">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                Multiple professional templates
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Choose structural layouts tailored for students, open-source
                maintainers, specialists, or founders.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {README_TEMPLATES.slice(0, 4).map((tpl) => {
                  const active = tpl.id === selectedTpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTpl(tpl)}
                      className={`h-7 rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors ${
                        active
                          ? "border-accent bg-accent/10 text-accentInk"
                          : "border-hairline bg-subtleBg text-muted hover:text-ink"
                      }`}
                    >
                      {tpl.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[8px] border border-hairline bg-subtleBg p-3">
                <div className="text-[11px] font-medium text-muted">
                  Section order ({selectedTpl.audience})
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {selectedTpl.sections.map((section, idx) => (
                    <span
                      key={section}
                      className="rounded border border-hairline bg-surface px-2 py-0.5 text-[11px] text-ink"
                    >
                      {idx + 1}. {section}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Markdown editing (5 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-5">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                Markdown editing
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Edit raw Markdown directly and review line-by-line diffs.
              </p>
            </div>

            <div className="mt-4">
              <label htmlFor="bento-md-edit" className="sr-only">
                Sample Markdown editor
              </label>
              <textarea
                id="bento-md-edit"
                rows={3}
                value={rawSnippet}
                onChange={(e) => setRawSnippet(e.target.value)}
                className="w-full rounded-[8px] border border-hairline bg-subtleBg p-2.5 font-mono text-[12px] leading-relaxed text-ink focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          {/* 5. GitHub profile customization (6 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-6">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                GitHub profile customization
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Toggle stats cards, contribution streaks, typing SVG, and badges
                individually.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {(
                [
                  { key: "stats", label: "GitHub stats" },
                  { key: "streak", label: "Streak card" },
                  { key: "typing", label: "Typing SVG" },
                  { key: "openToWork", label: "Open to Work" },
                ] as const
              ).map((item) => {
                const enabled = widgets[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setWidgets((prev) => ({
                        ...prev,
                        [item.key]: !prev[item.key],
                      }))
                    }
                    className={`flex h-9 items-center justify-between rounded-control border px-3 text-[13px] font-medium transition-colors ${
                      enabled
                        ? "border-accent/40 bg-accent/5 text-ink"
                        : "border-hairline bg-subtleBg text-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        enabled ? "bg-accent" : "bg-subtle/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. AI-powered refinement (6 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-6">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                AI-powered refinement
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Ask for targeted edits and inspect changes before exporting.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="rounded-[8px] border border-hairline bg-subtleBg p-2.5 font-mono text-[11.5px]">
                <div className="text-danger">
                  - Built a distributed queue service across multiple clusters.
                </div>
                <div className="text-success">
                  {refined
                    ? "+ Distributed Go task queue with Redis retries."
                    : "+ Distributed Go task queue with Prometheus metrics."}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Sample refinement instruction"
                  value={refineText}
                  onChange={(e) => {
                    setRefineText(e.target.value);
                    setRefined(false);
                  }}
                  className="h-9 flex-1 rounded-control border border-hairline bg-surface px-2.5 text-[13px] text-ink focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setRefined((v) => !v)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-control bg-accent px-3 text-[12px] font-medium text-white"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
