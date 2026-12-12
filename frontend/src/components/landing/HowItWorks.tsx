import React from "react";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-hairline py-20 lg:py-[112px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
            How it works
          </p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            Three steps from profile details to a published README.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-semibold text-accentInk">
              01 · Profile inputs
            </div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Tell us about yourself.
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Enter your role, skills, projects, achievements, and contact
              links. Drafts autosave in your browser.
            </p>
            <div className="mt-5 space-y-2 rounded-[8px] border border-hairline bg-surface p-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-muted">GitHub</span>
                <span className="font-mono text-ink">@aaravmehta</span>
              </div>
              <div className="flex items-center justify-between border-t border-hairline pt-2">
                <span className="text-muted">Projects</span>
                <span className="font-medium text-ink">PulseQueue, TraceLens</span>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-semibold text-accentInk">
              02 · Generation & layout
            </div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Generate and customize your README.
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Pick a structural template, stream the output, edit raw Markdown,
              or refine sections with plain instructions.
            </p>
            <div className="mt-5 space-y-2 rounded-[8px] border border-hairline bg-surface p-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-muted">Template</span>
                <span className="font-medium text-ink">Technical Specialist</span>
              </div>
              <div className="flex items-center justify-between border-t border-hairline pt-2">
                <span className="text-muted">Refine</span>
                <span className="font-mono text-accentInk">Make bio concise</span>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border-t border-hairline pt-6">
            <div className="text-[12px] font-semibold text-accentInk">
              03 · Export & publish
            </div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-ink">
              Export your Markdown and publish it on GitHub.
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Copy or download README.md and commit it to your profile
              repository.
            </p>
            <div className="mt-5 space-y-2 rounded-[8px] border border-hairline bg-surface p-3 font-mono text-[12px]">
              <div className="flex items-center justify-between text-ink">
                <span>README.md</span>
                <span className="text-success">Exported</span>
              </div>
              <div className="border-t border-hairline pt-2 text-muted">
                git commit -m &quot;Update profile&quot;
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
