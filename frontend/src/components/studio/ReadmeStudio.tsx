"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  RefreshCw,
} from "lucide-react";
import { InsetCard } from "@/components/ui/InsetCard";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { MarkdownPreview } from "@/components/studio/MarkdownPreview";
import { RawMarkdownView } from "@/components/studio/RawMarkdownView";
import { RefineBar } from "@/components/studio/RefineBar";
import type { StreamStatus } from "@/hooks/useReadmeStream";

interface ReadmeStudioProps {
  markdown: string;
  status: StreamStatus;
  errorMessage: string | null;
  onBackToForm: () => void;
  onRegenerate: () => void;
  onRefine: (instruction: string) => void;
  onNotify: (message: string, variant?: "default" | "success" | "error") => void;
}

type MobileTab = "preview" | "raw";

function SkeletonLoader() {
  return (
    <div className="space-y-4 py-2" aria-label="Generating README">
      <div className="h-28 w-full animate-pulse rounded-input bg-field" />
      <div className="flex gap-2">
        <div className="h-6 w-28 animate-pulse rounded-full bg-field" />
        <div className="h-6 w-24 animate-pulse rounded-full bg-field" />
      </div>
      <div className="space-y-2.5 pt-2">
        <div className="h-4 w-2/3 animate-pulse rounded bg-field" />
        <div className="h-4 w-full animate-pulse rounded bg-field" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-field" />
      </div>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="h-24 animate-pulse rounded-input bg-field" />
        <div className="h-24 animate-pulse rounded-input bg-field" />
      </div>
    </div>
  );
}

export function ReadmeStudio({
  markdown,
  status,
  errorMessage,
  onBackToForm,
  onRegenerate,
  onRefine,
  onNotify,
}: ReadmeStudioProps) {
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [copied, setCopied] = useState(false);

  const isBusy = status === "connecting" || status === "streaming";
  const hasContent = markdown.trim().length > 0;

  const handleCopy = async () => {
    if (!hasContent) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      onNotify("Copied markdown to clipboard", "success");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify("Could not copy automatically. Select the raw markdown instead.", "error");
    }
  };

  const handleDownload = () => {
    if (!hasContent) return;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify("Downloaded README.md", "success");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onBackToForm}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Edit details</span>
          </Button>
          <div>
            <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink sm:text-[26px]">
              Your README.md
            </h1>
            <p className="text-[13px] text-muted">
              {status === "connecting" && "Preparing your profile layout..."}
              {status === "streaming" && "Streaming markdown..."}
              {status === "done" && "Ready to copy or refine."}
              {status === "error" && "Generation paused due to an error."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            onClick={onRegenerate}
            disabled={isBusy}
          >
            <RefreshCw
              className={`h-4 w-4 ${isBusy ? "animate-spin" : ""}`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Regenerate</span>
          </Button>
          <Button
            variant="secondary"
            onClick={handleCopy}
            disabled={!hasContent || isBusy}
          >
            {copied ? (
              <Check className="h-4 w-4 text-success" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </Button>
          <Button
            variant="primary"
            onClick={handleDownload}
            disabled={!hasContent || isBusy}
          >
            <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Download README.md</span>
          </Button>
        </div>
      </div>

      {status === "error" && errorMessage && (
        <InsetCard className="border-danger/30 bg-danger/5">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-danger"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-[15px] font-medium text-ink">
                Could not complete generation
              </p>
              <p className="text-[14px] text-muted">{errorMessage}</p>
            </div>
          </div>
        </InsetCard>
      )}

      {/* Mobile segmented switcher */}
      <div className="lg:hidden">
        <SegmentedControl
          ariaLabel="Switch between preview and raw markdown"
          value={mobileTab}
          onChange={setMobileTab}
          options={[
            { value: "preview", label: "Preview" },
            { value: "raw", label: "Raw Markdown" },
          ]}
        />
      </div>

      {/* Desktop side-by-side / Mobile tabbed */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <InsetCard
          padding="none"
          className={`overflow-hidden ${
            mobileTab === "raw" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="border-b border-hairline bg-grouped px-4 py-3 sm:px-5">
            <span className="text-[13px] font-medium text-muted">
              Rendered preview
            </span>
          </div>
          <div className="max-h-[620px] min-h-[360px] overflow-y-auto p-5 sm:p-6">
            {status === "connecting" ? (
              <SkeletonLoader />
            ) : hasContent ? (
              <MarkdownPreview
                content={markdown}
                isStreaming={status === "streaming"}
              />
            ) : (
              <p className="text-[14px] text-muted">
                No preview available yet.
              </p>
            )}
          </div>
        </InsetCard>

        <InsetCard
          padding="none"
          className={`overflow-hidden ${
            mobileTab === "preview" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="border-b border-hairline bg-grouped px-4 py-3 sm:px-5">
            <span className="text-[13px] font-medium text-muted">
              Raw markdown
            </span>
          </div>
          <div className="max-h-[620px] min-h-[360px] overflow-y-auto p-4 sm:p-5">
            {status === "connecting" ? (
              <SkeletonLoader />
            ) : hasContent ? (
              <RawMarkdownView
                content={markdown}
                isStreaming={status === "streaming"}
              />
            ) : (
              <p className="text-[14px] text-muted">
                No markdown generated yet.
              </p>
            )}
          </div>
        </InsetCard>
      </div>

      <InsetCard>
        <h2 className="mb-3 text-[15px] font-semibold text-ink">
          Refine this draft
        </h2>
        <RefineBar onRefine={onRefine} disabled={isBusy || !hasContent} />
      </InsetCard>
    </div>
  );
}
