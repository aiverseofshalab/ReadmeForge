"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  Copy,
  Download,
  RefreshCw,
  Square,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { RawMarkdownView } from "@/components/studio/RawMarkdownView";
import { DiffView } from "@/components/studio/DiffView";
import { getTemplateById } from "@/lib/templates";
import type { StreamStatus } from "@/hooks/useReadmeStream";
import type { ReadmeFormData, ReadmeTemplateId } from "@/types/readme";

export type PreviewTab = "preview" | "raw" | "diff";

interface PreviewPaneProps {
  formData: ReadmeFormData;
  templateId: ReadmeTemplateId;
  templateChangedPending: boolean;
  markdown: string;
  previousMarkdown: string;
  status: StreamStatus;
  errorMessage: string | null;
  activeTab: PreviewTab;
  onTabChange: (tab: PreviewTab) => void;
  onMarkdownChange: (nextMarkdown: string) => void;
  onGenerate: () => void;
  onStop: () => void;
  onRefine: (instruction: string) => void;
  onRestructureToTemplate: () => void;
  onPreviewTemplateBlueprint: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onLoadExample: () => void;
}

const REFINE_CHIPS = [
  "Make it more minimal",
  "Shorten project descriptions",
  "Move skills above projects",
];

function FirstTokenSkeleton() {
  return (
    <div className="space-y-4 py-1" aria-label="Waiting for first token">
      <div className="h-24 w-full animate-pulse rounded-input bg-subtleBg" />
      <div className="flex gap-2">
        <div className="h-5 w-24 animate-pulse rounded bg-subtleBg" />
        <div className="h-5 w-20 animate-pulse rounded bg-subtleBg" />
      </div>
      <div className="space-y-2 pt-2">
        <div className="h-3.5 w-2/3 animate-pulse rounded bg-subtleBg" />
        <div className="h-3.5 w-full animate-pulse rounded bg-subtleBg" />
        <div className="h-3.5 w-4/5 animate-pulse rounded bg-subtleBg" />
      </div>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="h-20 animate-pulse rounded-input bg-subtleBg" />
        <div className="h-20 animate-pulse rounded-input bg-subtleBg" />
      </div>
    </div>
  );
}

export function PreviewPane({
  formData,
  templateId,
  templateChangedPending,
  markdown,
  previousMarkdown,
  status,
  errorMessage,
  activeTab,
  onTabChange,
  onMarkdownChange,
  onGenerate,
  onStop,
  onRefine,
  onRestructureToTemplate,
  onPreviewTemplateBlueprint,
  onCopy,
  onDownload,
  onLoadExample,
}: PreviewPaneProps) {
  const [instruction, setInstruction] = useState("");
  const isBusy = status === "connecting" || status === "streaming";
  const hasContent = markdown.trim().length > 0;
  const activeTemplate = getTemplateById(templateId);
  const hasBasics =
    Boolean(formData.basics.fullName.trim()) &&
    Boolean(formData.basics.githubUsername.trim()) &&
    Boolean(formData.basics.jobTitle.trim());

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = instruction.trim();
    if (!trimmed || isBusy || !hasContent) return;
    onRefine(trimmed);
    setInstruction("");
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-card border border-hairline bg-surface shadow-card">
      {/* Thin top streaming progress bar */}
      {isBusy && (
        <div
          className="absolute inset-x-0 top-0 z-20 h-[2px] overflow-hidden bg-hairline"
          role="progressbar"
          aria-label="Streaming README"
        >
          <div
            className={`h-full bg-accent transition-all duration-300 ${
              status === "connecting" ? "w-1/3 animate-pulse" : "w-4/5"
            }`}
          />
        </div>
      )}

      {/* Pane Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtleBg/50 px-3.5 py-2.5">
        <div
          role="tablist"
          aria-label="Preview format"
          className="inline-flex rounded-control border border-hairline bg-subtleBg p-0.5"
        >
          {(
            [
              { value: "preview", label: "Preview" },
              { value: "raw", label: "Markdown" },
              { value: "diff", label: "Diff" },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onTabChange(tab.value)}
                className={`h-7 rounded-[6px] px-2.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  selected
                    ? "border border-hairline bg-surface text-ink shadow-card"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {isBusy ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={onStop}
              title="Stop generation"
            >
              <Square
                className="h-3 w-3 fill-current"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>Stop</span>
            </Button>
          ) : (
            <Button
              variant={hasContent ? "secondary" : "primary"}
              size="sm"
              onClick={onGenerate}
              title="Generate or regenerate README"
            >
              <RefreshCw
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{hasContent ? "Regenerate" : "Generate"}</span>
            </Button>
          )}

          <button
            type="button"
            onClick={onCopy}
            disabled={!hasContent || isBusy}
            title="Copy Markdown"
            aria-label="Copy Markdown"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-hairline bg-surface text-muted transition-colors hover:text-ink disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={!hasContent || isBusy}
            title="Download README.md"
            aria-label="Download README.md"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-hairline bg-surface text-muted transition-colors hover:text-ink disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        {templateChangedPending && hasContent && !isBusy && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-control border border-accent/30 bg-accent/5 px-3 py-2 text-[12px]">
            <span className="text-ink">
              Template switched to <strong>{activeTemplate.name}</strong>.
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={onRestructureToTemplate}
            >
              Restructure draft
            </Button>
          </div>
        )}

        {status === "error" && errorMessage && (
          <div
            role="alert"
            className="mb-4 flex items-start justify-between gap-3 rounded-control border border-danger/30 bg-danger/5 p-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-danger"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] font-medium text-ink">
                  Generation failed
                </p>
                <p className="mt-0.5 text-[12px] text-muted">{errorMessage}</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={onGenerate}>
              Retry
            </Button>
          </div>
        )}

        {status === "connecting" ? (
          <FirstTokenSkeleton />
        ) : !hasContent ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-control border border-dashed border-hairline bg-subtleBg/30 p-6 text-center">
            <span className="rounded border border-hairline bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
              Template: {activeTemplate.name}
            </span>
            <p className="mt-3 text-[14px] font-medium text-ink">
              {hasBasics
                ? `Ready to build for ${formData.basics.fullName}`
                : "Live README preview"}
            </p>
            <p className="mt-1 max-w-sm text-[12.5px] leading-relaxed text-muted">
              {activeTemplate.sections.join(" → ")}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {!hasBasics && (
                <Button variant="secondary" size="sm" onClick={onLoadExample}>
                  Load example
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={onPreviewTemplateBlueprint}
              >
                Preview template draft
              </Button>
              <Button variant="primary" size="sm" onClick={onGenerate}>
                Generate README
              </Button>
            </div>
          </div>
        ) : activeTab === "preview" ? (
          <MarkdownPreview
            content={markdown}
            isStreaming={status === "streaming"}
          />
        ) : activeTab === "raw" ? (
          <RawMarkdownView
            content={markdown}
            isStreaming={status === "streaming"}
            onChange={onMarkdownChange}
          />
        ) : (
          <DiffView previous={previousMarkdown} current={markdown} />
        )}
      </div>

      {/* Docked Refine Bar */}
      <div className="border-t border-hairline bg-subtleBg/40 p-3">
        <form onSubmit={handleRefineSubmit} className="flex items-center gap-2">
          <label htmlFor="workspace-refine-input" className="sr-only">
            Refine README instruction
          </label>
          <input
            id="workspace-refine-input"
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            disabled={isBusy || !hasContent}
            placeholder={
              hasContent
                ? "Refine README (e.g. make it more minimal)"
                : "Generate or preview a draft first to refine it"
            }
            className="h-9 flex-1 rounded-control border border-hairline bg-surface px-3 text-[13px] text-ink placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isBusy || !hasContent || !instruction.trim()}
            className="h-9 px-3"
          >
            <span>Refine</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Button>
        </form>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {REFINE_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={isBusy || !hasContent}
              onClick={() => onRefine(chip)}
              className="inline-flex h-6 items-center rounded-[6px] border border-hairline bg-surface px-2 text-[11px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-ink disabled:opacity-40"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
