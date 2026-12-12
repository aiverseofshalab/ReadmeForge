"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Cpu,
  Download,
  FolderGit2,
  Link2,
  SlidersHorizontal,
  User,
} from "lucide-react";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { EXAMPLE_FORM_DATA } from "@/lib/example-data";
import {
  buildTemplateDraftMarkdown,
  README_TEMPLATES,
} from "@/lib/templates";
import type { ReadmeTemplateId } from "@/types/readme";

const SHOWCASE_STEPS = [
  { id: 0, label: "Basics", Icon: User },
  { id: 1, label: "Skills", Icon: Cpu },
  { id: 2, label: "Projects", Icon: FolderGit2 },
  { id: 3, label: "Achievements", Icon: Award },
  { id: 4, label: "Contact", Icon: Link2 },
  { id: 5, label: "Template & Style", Icon: SlidersHorizontal },
] as const;

export function ProductShowcase() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [templateId, setTemplateId] = useState<ReadmeTemplateId>(
    "professional-portfolio"
  );
  const [fullName, setFullName] = useState(EXAMPLE_FORM_DATA.basics.fullName);
  const [jobTitle, setJobTitle] = useState(EXAMPLE_FORM_DATA.basics.jobTitle);
  const [location, setLocation] = useState(EXAMPLE_FORM_DATA.basics.location);
  const [outputTab, setOutputTab] = useState<"preview" | "markdown">("preview");
  const [copied, setCopied] = useState(false);

  const liveData = useMemo(
    () => ({
      ...EXAMPLE_FORM_DATA,
      basics: {
        ...EXAMPLE_FORM_DATA.basics,
        fullName: fullName || "Aarav Mehta",
        jobTitle: jobTitle || "Software Engineer",
        location: location || "Bengaluru, India",
      },
    }),
    [fullName, jobTitle, location]
  );

  const liveMarkdown = useMemo(
    () => buildTemplateDraftMarkdown(liveData, templateId),
    [liveData, templateId]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors in restricted browsers
    }
  };

  const handleDownload = () => {
    const blob = new Blob([liveMarkdown], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="showcase"
      className="border-t border-hairline py-20 lg:py-[112px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
              Interactive workspace
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Edit structured profile inputs beside a live README preview.
            </h2>
          </div>

          <Link
            href={`/builder?template=${templateId}&example=1`}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accentInk hover:underline"
          >
            <span>Open full builder</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        {/* Full-width realistic three-pane showcase */}
        <div className="mt-10 overflow-hidden rounded-[14px] border border-hairline bg-surface shadow-window">
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-subtleBg px-4 py-2.5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] font-semibold text-ink">
                aaravmehta-readme
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <Check className="h-3 w-3 text-success" strokeWidth={2} aria-hidden="true" />
                Autosaved
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-control border border-hairline bg-surface p-0.5">
                <button
                  type="button"
                  onClick={() => setOutputTab("preview")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    outputTab === "preview"
                      ? "bg-subtleBg text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setOutputTab("markdown")}
                  className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium ${
                    outputTab === "markdown"
                      ? "bg-subtleBg text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Markdown
                </button>
              </div>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex h-8 items-center gap-1.5 rounded-control border border-hairline bg-surface px-2.5 text-[12px] font-medium text-ink hover:bg-subtleBg"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.75} />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex h-8 items-center gap-1.5 rounded-control bg-accent px-3 text-[12px] font-medium text-white hover:opacity-95"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Export README.md</span>
              </button>
            </div>
          </div>

          {/* 3-pane body */}
          <div className="grid grid-cols-1 lg:grid-cols-[190px_minmax(0,1fr)_minmax(0,1.25fr)]">
            {/* Left step navigation */}
            <div className="border-b border-hairline bg-canvas/50 p-3 lg:border-b-0 lg:border-r">
              <div className="flex gap-1 overflow-x-auto lg:flex-col">
                {SHOWCASE_STEPS.map(({ id, label, Icon }) => {
                  const active = activeStep === id;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActiveStep(id)}
                      className={`flex shrink-0 items-center justify-between gap-2 rounded-control px-2.5 py-2 text-[12.5px] font-medium transition-colors ${
                        active
                          ? "border border-hairline bg-surface text-ink shadow-card"
                          : "border border-transparent text-muted hover:bg-subtleBg hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon
                          className={`h-3.5 w-3.5 ${
                            active ? "text-accentInk" : "text-subtle"
                          }`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{label}</span>
                      </span>
                      <Check
                        className="hidden h-3 w-3 text-success lg:inline"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center editing panel */}
            <div className="border-b border-hairline p-5 lg:border-b-0 lg:border-r">
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-accentInk">
                    Editing panel
                  </div>
                  <h3 className="mt-1 text-[16px] font-semibold text-ink">
                    {SHOWCASE_STEPS[activeStep].label} & Template
                  </h3>
                </div>

                {activeStep === 0 || activeStep === 5 ? (
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="showcase-name"
                        className="mb-1 block text-[12px] font-medium text-ink"
                      >
                        Full name
                      </label>
                      <input
                        id="showcase-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-9 w-full rounded-control border border-hairline bg-surface px-3 text-[13px] text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="showcase-role"
                          className="mb-1 block text-[12px] font-medium text-ink"
                        >
                          Role title
                        </label>
                        <input
                          id="showcase-role"
                          type="text"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          className="h-9 w-full rounded-control border border-hairline bg-surface px-3 text-[13px] text-ink focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="showcase-loc"
                          className="mb-1 block text-[12px] font-medium text-ink"
                        >
                          Location
                        </label>
                        <input
                          id="showcase-loc"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="h-9 w-full rounded-control border border-hairline bg-surface px-3 text-[13px] text-ink focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : activeStep === 1 ? (
                  <div className="space-y-2.5">
                    <div className="text-[12px] font-medium text-ink">
                      Categorized skills
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        ...EXAMPLE_FORM_DATA.skills.languages,
                        ...EXAMPLE_FORM_DATA.skills.frontend,
                        ...EXAMPLE_FORM_DATA.skills.backend,
                      ].map((s) => (
                        <span
                          key={s}
                          className="rounded-[6px] border border-hairline bg-subtleBg px-2 py-1 text-[12px] font-medium text-ink"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {EXAMPLE_FORM_DATA.projects.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-control border border-hairline bg-subtleBg/40 p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] font-semibold text-ink">
                            {p.name}
                          </span>
                          <span className="rounded bg-success/10 px-1.5 py-0.5 text-[11px] font-medium text-success">
                            {p.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[12px] text-muted">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Template selector inside center editing panel */}
                <div className="border-t border-hairline pt-4">
                  <div className="mb-2 text-[12px] font-medium text-ink">
                    Template selector
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {README_TEMPLATES.map((tpl) => {
                      const active = tpl.id === templateId;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => setTemplateId(tpl.id)}
                          className={`rounded-control border px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors ${
                            active
                              ? "border-accent bg-accent/5 text-accentInk"
                              : "border-hairline bg-surface text-muted hover:text-ink"
                          }`}
                        >
                          {tpl.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right live preview / Markdown structure */}
            <div className="max-h-[460px] overflow-y-auto bg-surface p-5">
              {outputTab === "preview" ? (
                <MarkdownPreview content={liveMarkdown} />
              ) : (
                <pre className="whitespace-pre-wrap rounded-[8px] border border-hairline bg-subtleBg p-4 font-mono text-[12px] leading-[1.6] text-ink">
                  {liveMarkdown}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
