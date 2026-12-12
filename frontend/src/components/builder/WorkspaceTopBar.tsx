"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Command,
  Copy,
  Download,
  FileText,
  RotateCcw,
} from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface WorkspaceTopBarProps {
  projectName: string;
  onProjectNameChange: (name: string) => void;
  lastSavedAt: number | null;
  hasMarkdown: boolean;
  onOpenPalette: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onLoadExample: () => void;
  onRequestReset: () => void;
}

export function WorkspaceTopBar({
  projectName,
  onProjectNameChange,
  lastSavedAt,
  hasMarkdown,
  onOpenPalette,
  onCopy,
  onDownload,
  onLoadExample,
  onRequestReset,
}: WorkspaceTopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClick);
    return () => window.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-hairline backdrop-blur-md"
      style={{ backgroundColor: "var(--bg-nav-glass)" }}
    >
      <div className="mx-auto flex h-14 max-w-container items-center justify-between gap-3 px-6">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="inline-flex h-8 shrink-0 items-center rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Wordmark className="[&>span]:hidden sm:[&>span]:inline" />
          </Link>

          <span className="text-hairline hidden sm:inline" aria-hidden="true">
            /
          </span>

          <div className="flex min-w-0 items-center gap-2">
            <label htmlFor="workspace-project-name" className="sr-only">
              Project name
            </label>
            <input
              id="workspace-project-name"
              type="text"
              value={projectName}
              onChange={(e) => onProjectNameChange(e.target.value)}
              aria-label="Project name"
              className="h-8 w-36 truncate rounded-control border border-transparent bg-transparent px-2 font-mono text-[13px] font-medium text-ink transition-colors hover:border-hairline hover:bg-surface focus:border-accent focus:bg-surface focus:outline-none sm:w-44"
            />
            <span className="hidden items-center gap-1 text-[12px] text-muted md:inline-flex">
              <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.75} aria-hidden="true" />
              <span>{lastSavedAt ? "Saved just now" : "Draft ready"}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            title="Open command palette (Cmd+K / Ctrl+K)"
            className="hidden h-8 items-center gap-1.5 rounded-control border border-hairline bg-surface px-2.5 text-[12px] font-medium text-muted transition-colors hover:text-ink sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Command className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Commands</span>
            <kbd className="rounded border border-hairline bg-subtleBg px-1 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-8 items-center gap-1.5 rounded-control border border-hairline bg-surface px-3 text-[13px] font-medium text-ink transition-colors hover:bg-subtleBg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Export</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} aria-hidden="true" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-52 overflow-hidden rounded-card border border-hairline bg-surface p-1 shadow-window"
              >
                <button
                  type="button"
                  role="menuitem"
                  disabled={!hasMarkdown}
                  onClick={() => {
                    onCopy();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-control px-2.5 py-2 text-left text-[13px] text-ink hover:bg-subtleBg disabled:opacity-40"
                >
                  <span className="flex items-center gap-2">
                    <Copy className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                    Copy markdown
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  disabled={!hasMarkdown}
                  onClick={() => {
                    onDownload();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-control px-2.5 py-2 text-left text-[13px] text-ink hover:bg-subtleBg disabled:opacity-40"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                    Download README.md
                  </span>
                </button>
                <div className="my-1 border-t border-hairline" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onLoadExample();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-control px-2.5 py-2 text-left text-[13px] text-ink hover:bg-subtleBg"
                >
                  <FileText className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                  Load example data
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onRequestReset();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-control px-2.5 py-2 text-left text-[13px] text-danger hover:bg-danger/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Clear draft
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
