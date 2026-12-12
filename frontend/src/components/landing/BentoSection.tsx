"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Send } from "lucide-react";

const THEME_SWATCHES = [
  { name: "Navy and Sky", bg: "#0B2545", accent: "#38BDF8", text: "#F8FAFC" },
  { name: "Minimal Light", bg: "#F4F4F5", accent: "#18181B", text: "#18181B" },
  { name: "Mono", bg: "#18181B", accent: "#A1A1AA", text: "#FAFAFA" },
  { name: "Sunset", bg: "#431407", accent: "#FB923C", text: "#FFF7ED" },
];

export function BentoSection() {
  const [activeTheme, setActiveTheme] = useState(THEME_SWATCHES[0]);
  const [refineText, setRefineText] = useState("Make the bio two lines");
  const [refineApplied, setRefineApplied] = useState(false);
  const [viewTab, setViewTab] = useState<"rendered" | "raw">("rendered");
  const [widgets, setWidgets] = useState({
    stats: true,
    streak: true,
    typing: true,
    openToWork: false,
  });
  const [copiedDemo, setCopiedDemo] = useState(false);

  return (
    <section id="product" className="border-t border-hairline py-20 lg:py-[120px]">
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
            Product capabilities
          </p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            Built like an editor, not a form submission.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tile 1: Live theme switcher (7 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">
                  Coordinated color themes
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  Click a swatch to preview how banners and badges match.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {THEME_SWATCHES.map((swatch) => {
                  const active = swatch.name === activeTheme.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setActiveTheme(swatch)}
                      aria-label={`Preview ${swatch.name} theme`}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-control border px-2.5 text-[12px] font-medium transition-colors ${
                        active
                          ? "border-accent bg-subtleBg text-ink"
                          : "border-hairline bg-surface text-muted hover:text-ink"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-hairline"
                        style={{ backgroundColor: swatch.bg }}
                      />
                      <span className="hidden sm:inline">{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="mt-5 rounded-[8px] border border-hairline p-4 transition-colors duration-200"
              style={{ backgroundColor: activeTheme.bg, color: activeTheme.text }}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[16px] font-semibold">Aarav Mehta</div>
                  <div className="text-[12px] opacity-80">
                    Software Engineer · {activeTheme.name}
                  </div>
                </div>
                <span
                  className="rounded px-2.5 py-1 font-mono text-[11px] font-medium"
                  style={{
                    backgroundColor: activeTheme.accent,
                    color: activeTheme.bg === "#F4F4F5" ? "#FFFFFF" : "#0F1115",
                  }}
                >
                  Open to Work
                </span>
              </div>
            </div>
          </div>

          {/* Tile 2: Streaming generation (5 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-5">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                Streaming output
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Markdown arrives token by token over SSE with instant cancel.
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-[8px] border border-hairline bg-subtleBg">
              <div className="h-[2px] w-full bg-hairline">
                <div className="h-full w-3/4 bg-accent" />
              </div>
              <div className="space-y-1.5 p-3 font-mono text-[12px] text-ink">
                <div className="text-muted">POST /api/generate → 200 text/event-stream</div>
                <div>## Featured Projects</div>
                <div className="text-muted">- PulseQueue (Go, Redis)</div>
              </div>
            </div>
          </div>

          {/* Tile 3: Refine with instructions (5 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-5">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                Refine with plain instructions
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Request targeted edits without re-filling your details.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="rounded-[8px] border border-hairline bg-subtleBg p-2.5 font-mono text-[11.5px]">
                <div className="text-danger">
                  - Building systems for distributed teams across India.
                </div>
                <div className="text-success">
                  {refineApplied
                    ? "+ Systems engineer building Go services in Bengaluru."
                    : "+ Backend engineer focused on Go and Redis."}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Sample refine instruction"
                  value={refineText}
                  onChange={(e) => {
                    setRefineText(e.target.value);
                    setRefineApplied(false);
                  }}
                  className="h-9 flex-1 rounded-control border border-hairline bg-surface px-2.5 text-[13px] text-ink focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setRefineApplied((v) => !v)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-control bg-accent px-3 text-[12px] font-medium text-white"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Tile 4: Raw markdown / rendered toggle (7 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">
                  Rendered preview and raw markdown
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  Inspect GitHub-flavored rendering side by side with source.
                </p>
              </div>

              <div className="inline-flex rounded-control border border-hairline bg-subtleBg p-0.5">
                <button
                  type="button"
                  onClick={() => setViewTab("rendered")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    viewTab === "rendered"
                      ? "border border-hairline bg-surface text-ink shadow-card"
                      : "text-muted"
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab("raw")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    viewTab === "raw"
                      ? "border border-hairline bg-surface text-ink shadow-card"
                      : "text-muted"
                  }`}
                >
                  Markdown
                </button>
              </div>
            </div>

            <div className="mt-5 rounded-[8px] border border-hairline bg-subtleBg p-3.5">
              {viewTab === "rendered" ? (
                <div className="space-y-1.5">
                  <div className="text-[14px] font-semibold text-ink">
                    Featured Projects
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                    <div className="rounded border border-hairline bg-surface p-2.5">
                      <div className="font-medium text-ink">PulseQueue</div>
                      <div className="mt-0.5 text-muted">Go · Redis · Docker</div>
                    </div>
                    <div className="rounded border border-hairline bg-surface p-2.5">
                      <div className="font-medium text-ink">TraceLens</div>
                      <div className="mt-0.5 text-muted">TypeScript · Next.js</div>
                    </div>
                  </div>
                </div>
              ) : (
                <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-ink">
                  {`<table><tr>\n  <td><strong>PulseQueue</strong> — Go, Redis, Docker</td>\n  <td><strong>TraceLens</strong> — TypeScript, Next.js</td>\n</tr></table>`}
                </pre>
              )}
            </div>
          </div>

          {/* Tile 5: GitHub stats widgets (6 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-6">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                Optional GitHub widgets
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Toggle stats, streak cards, or badges on or off cleanly.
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

          {/* Tile 6: One-click export (6 cols) */}
          <div className="flex flex-col justify-between rounded-card border border-hairline bg-surface p-5 shadow-card lg:col-span-6">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                One-click export
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                Copy clean markdown or download README.md ready to commit.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-hairline bg-subtleBg p-3">
              <span className="font-mono text-[12px] text-muted">
                README.md · 2.4 KB
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCopiedDemo(true);
                    setTimeout(() => setCopiedDemo(false), 1500);
                  }}
                  className="inline-flex h-8 items-center gap-1.5 rounded-control border border-hairline bg-surface px-2.5 text-[12px] font-medium text-ink"
                >
                  {copiedDemo ? (
                    <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.75} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                  <span>{copiedDemo ? "Copied" : "Copy"}</span>
                </button>
                <span className="inline-flex h-8 items-center gap-1.5 rounded-control bg-accent px-2.5 text-[12px] font-medium text-white">
                  <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Download</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
