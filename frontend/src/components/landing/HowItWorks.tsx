import React from "react";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-hairline py-20 lg:py-[120px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
            How it works
          </p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            From structured details to a committed README in three steps.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-medium text-accentInk">Step 1</div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Enter your engineering facts
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Fill in your target role, skills, projects, and links. Drafts
              autosave locally on every edit.
            </p>
            <div className="mt-5 rounded-[8px] border border-hairline bg-surface p-3 text-[12px]">
              <div className="flex items-center justify-between text-muted">
                <span>Role</span>
                <span className="font-medium text-ink">Software Engineer</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-hairline pt-2 text-muted">
                <span>Stack</span>
                <span className="font-mono text-ink">Go, React, Redis</span>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-medium text-accentInk">Step 2</div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Select theme, tone, and widgets
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Pick one of four cohesive palettes and toggle only the GitHub stat
              cards you want displayed.
            </p>
            <div className="mt-5 rounded-[8px] border border-hairline bg-surface p-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-muted">Palette</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0B2545]" />
                  Navy and Sky
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-hairline pt-2">
                <span className="text-muted">Tone</span>
                <span className="rounded bg-subtleBg px-2 py-0.5 font-medium text-ink">
                  Professional
                </span>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-medium text-accentInk">Step 3</div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Refine, diff, and export
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Watch your README stream in, compare edits against the previous
              draft, and download README.md.
            </p>
            <div className="mt-5 rounded-[8px] border border-hairline bg-surface p-3 font-mono text-[12px]">
              <div className="flex items-center justify-between text-ink">
                <span>README.md</span>
                <span className="text-success">Ready</span>
              </div>
              <div className="mt-2 border-t border-hairline pt-2 text-muted">
                git add README.md && git push
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
