import React from "react";
import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas py-14">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <Wordmark />
            <p className="max-w-xs text-[14px] leading-relaxed text-muted">
              Developer-focused GitHub profile README builder with structured
              templates, live Markdown editing, and instant export.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Product
            </h3>
            <ul className="space-y-2 text-[14px] text-muted">
              <li>
                <Link href="/builder" className="hover:text-ink transition-colors">
                  Builder
                </Link>
              </li>
              <li>
                <a href="#product" className="hover:text-ink transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#templates" className="hover:text-ink transition-colors">
                  Templates
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-ink transition-colors">
                  Before and after
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Resources
            </h3>
            <ul className="space-y-2 text-[14px] text-muted">
              <li>
                <a href="#how-it-works" className="hover:text-ink transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ink transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link href="/builder?example=1" className="hover:text-ink transition-colors">
                  Sample profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-subtle">
              Privacy & Terms
            </h3>
            <ul className="space-y-2 text-[14px] text-muted">
              <li>Local browser drafts</li>
              <li>No account tracking</li>
              <li>MIT License</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-[12px] text-subtle sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} ReadmeForge. All rights reserved.</span>
          <span>Press Cmd/Ctrl+K inside the builder for commands</span>
        </div>
      </div>
    </footer>
  );
}
