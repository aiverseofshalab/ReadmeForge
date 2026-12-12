import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="border-t border-hairline py-20 lg:py-[120px]">
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-hairline bg-surface p-8 shadow-card sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Ready to ship a clear GitHub profile.
            </h2>
            <p className="mt-2 text-[15px] leading-[24px] text-muted">
              Open the workspace, load the sample profile or start from scratch,
              and export a clean README.md in minutes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/builder?example=1"
              className="inline-flex h-11 items-center justify-center rounded-control border border-hairline bg-subtleBg px-4 text-[14px] font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Try sample data
            </Link>
            <Link
              href="/builder"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Open builder</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
