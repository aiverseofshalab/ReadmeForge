import React from "react";
import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas py-16">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Wordmark />
            <p className="max-w-xs text-[14px] leading-relaxed text-muted">
              Structured GitHub profile README generation built for engineers
              who prefer plain facts over filler.
            </p>
            <div className="inline-flex items-center gap-2 rounded-control border border-hairline bg-surface px-2.5 py-1 text-[12px] text-muted">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Generator API operational</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Product
            </h3>
            <ul className="space-y-2.5 text-[14px] text-muted">
              <li>
                <Link href="/builder" className="hover:text-ink transition-colors">
                  Builder workspace
                </Link>
              </li>
              <li>
                <a href="#before-after" className="hover:text-ink transition-colors">
                  Before and after
                </a>
              </li>
              <li>
                <a href="#templates" className="hover:text-ink transition-colors">
                  Templates
                </a>
              </li>
              <li>
                <a href="#product" className="hover:text-ink transition-colors">
                  Capabilities
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Resources
            </h3>
            <ul className="space-y-2.5 text-[14px] text-muted">
              <li>
                <a href="#how-it-works" className="hover:text-ink transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ink transition-colors">
                  Frequently asked questions
                </a>
              </li>
              <li>
                <Link href="/builder?example=1" className="hover:text-ink transition-colors">
                  Load sample profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Legal
            </h3>
            <ul className="space-y-2.5 text-[14px] text-muted">
              <li>
                <span className="text-muted">Local-first drafts</span>
              </li>
              <li>
                <span className="text-muted">MIT License</span>
              </li>
              <li>
                <span className="text-muted">No tracking cookies</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-[12px] text-subtle sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} ReadmeForge. All rights reserved.</span>
          <span>Shortcuts: Cmd/Ctrl+K inside builder</span>
        </div>
      </div>
    </footer>
  );
}
