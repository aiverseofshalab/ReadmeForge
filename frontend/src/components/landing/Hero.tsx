"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { EXAMPLE_FORM_DATA } from "@/lib/example-data";
import {
  buildTemplateDraftMarkdown,
  README_TEMPLATES,
} from "@/lib/templates";
import type { ReadmeTemplateId } from "@/types/readme";

const HERO_TEMPLATE_IDS: ReadmeTemplateId[] = [
  "professional-portfolio",
  "minimal-developer",
  "open-source",
];

export function Hero() {
  const [heroTemplateId, setHeroTemplateId] = useState<ReadmeTemplateId>(
    "professional-portfolio"
  );
  const [heroName, setHeroName] = useState(EXAMPLE_FORM_DATA.basics.fullName);
  const [heroRole, setHeroRole] = useState(EXAMPLE_FORM_DATA.basics.jobTitle);
  const [heroTab, setHeroTab] = useState<"preview" | "raw">("preview");

  const liveData = useMemo(
    () => ({
      ...EXAMPLE_FORM_DATA,
      basics: {
        ...EXAMPLE_FORM_DATA.basics,
        fullName: heroName || "Aarav Mehta",
        jobTitle: heroRole || "Software Engineer",
      },
    }),
    [heroName, heroRole]
  );

  const renderedMarkdown = useMemo(
    () => buildTemplateDraftMarkdown(liveData, heroTemplateId),
    [liveData, heroTemplateId]
  );

  return (
    <section className="py-16 lg:py-[112px]">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-control border border-hairline bg-surface px-2.5 py-1 text-[12px] font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>6 structured profile layouts</span>
            </div>

            <h1 className="mt-5 text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[48px] lg:text-[54px] lg:leading-[58px]">
              Your GitHub Profile. Professionally Crafted.
            </h1>

            <p className="mt-5 text-[16px] leading-[26px] text-muted">
              ReadmeForge helps developers turn projects, technical skills, and
              achievements into clean, well-structured GitHub profile README.md
              files with live preview and Markdown export.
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

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-muted">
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
                Drafts stay in your browser
              </span>
            </div>
          </div>

          {/* Right column: realistic interactive ReadmeForge builder representation */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-card border border-hairline bg-surface shadow-window">
              {/* Top workspace bar */}
              <div className="flex h-10 items-center justify-between border-b border-hairline bg-subtleBg px-3.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[12px] font-medium text-ink">
                    aaravmehta / README.md
                  </span>
                  <span className="hidden rounded border border-hairline bg-surface px-1.5 py-0.5 text-[11px] text-muted sm:inline">
                    Saved just now
                  </span>
                </div>

                <div className="inline-flex rounded-[6px] border border-hairline bg-surface p-0.5">
                  <button
                    type="button"
                    onClick={() => setHeroTab("preview")}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                      heroTab === "preview"
                        ? "bg-subtleBg text-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab("raw")}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                      heroTab === "raw"
                        ? "bg-subtleBg text-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Markdown
                  </button>
                </div>
              </div>

              {/* Split builder preview */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left form controls */}
                <div className="border-b border-hairline bg-canvas/60 p-4 md:col-span-5 md:border-b-0 md:border-r">
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="mb-1 block text-[11px] font-medium text-muted"
                      >
                        Full name
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        value={heroName}
                        onChange={(e) => setHeroName(e.target.value)}
                        className="h-8 w-full rounded-[6px] border border-hairline bg-surface px-2.5 text-[12px] text-ink focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-role"
                        className="mb-1 block text-[11px] font-medium text-muted"
                      >
                        Role title
                      </label>
                      <input
                        id="hero-role"
                        type="text"
                        value={heroRole}
                        onChange={(e) => setHeroRole(e.target.value)}
                        className="h-8 w-full rounded-[6px] border border-hairline bg-surface px-2.5 text-[12px] text-ink focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Skills
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {["TypeScript", "Go", "Next.js", "PostgreSQL", "Redis"].map(
                          (skill) => (
                            <span
                              key={skill}
                              className="rounded border border-hairline bg-surface px-1.5 py-0.5 text-[11px] font-medium text-ink"
                            >
                              {skill}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Projects & GitHub stats
                      </div>
                      <div className="space-y-1.5 rounded-[6px] border border-hairline bg-surface p-2 text-[11px]">
                        <div className="flex items-center justify-between text-ink">
                          <span className="font-medium">PulseQueue</span>
                          <span className="text-success">Live</span>
                        </div>
                        <div className="flex items-center justify-between border-t border-hairline pt-1.5 text-muted">
                          <span>GitHub stats card</span>
                          <span className="font-mono text-accentInk">Enabled</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 text-[11px] font-medium text-muted">
                        Template layout
                      </div>
                      <div className="space-y-1">
                        {HERO_TEMPLATE_IDS.map((id) => {
                          const tpl = README_TEMPLATES.find((t) => t.id === id);
                          if (!tpl) return null;
                          const active = heroTemplateId === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setHeroTemplateId(id)}
                              className={`flex h-7 w-full items-center justify-between rounded-[6px] border px-2 text-[11px] font-medium transition-colors ${
                                active
                                  ? "border-accent bg-surface text-ink"
                                  : "border-hairline bg-surface/60 text-muted hover:text-ink"
                              }`}
                            >
                              <span className="truncate">{tpl.name}</span>
                              {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right live preview */}
                <div className="max-h-[380px] overflow-y-auto p-4 md:col-span-7">
                  {heroTab === "preview" ? (
                    <div className="scale-[0.94] origin-top-left w-[106%]">
                      <MarkdownPreview content={renderedMarkdown} />
                    </div>
                  ) : (
                    <pre className="whitespace-pre-wrap rounded-[8px] border border-hairline bg-subtleBg p-3 font-mono text-[11.5px] leading-[1.6] text-ink">
                      {renderedMarkdown}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
