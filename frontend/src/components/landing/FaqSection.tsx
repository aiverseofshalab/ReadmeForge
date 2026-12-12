"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { motionConfig } from "@/lib/design-tokens";

const FAQ_ITEMS = [
  {
    q: "Does ReadmeForge invent projects, employers, or metrics?",
    a: "No. Generated READMEs use only the details you provide. Any optional section left blank is omitted cleanly.",
  },
  {
    q: "How do the six README templates differ?",
    a: "Each template changes the section hierarchy and focus—for example placing education first for students, open-source repositories first for contributors, or ventures first for founders.",
  },
  {
    q: "Can I edit the raw Markdown directly?",
    a: "Yes. Switch to the Markdown tab inside the builder to edit the source directly and watch the rendered Preview and Diff tabs update.",
  },
  {
    q: "Where do I publish the exported README.md file?",
    a: "Create a public GitHub repository named identically to your GitHub username and commit README.md to the root directory.",
  },
  {
    q: "Do I need an account to save my progress?",
    a: "No account is needed. Your project name, selected template, form fields, and current step save automatically in local browser storage.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-hairline py-20 lg:py-[112px]">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
              FAQ
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Common questions
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              Details on templates, Markdown editing, and publishing to GitHub.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline border-y border-hairline">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accentInk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="text-[15px] font-medium text-ink">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <Minus
                          className="h-4 w-4 shrink-0 text-muted"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="h-4 w-4 shrink-0 text-muted"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: motionConfig.durationStandard,
                            ease: motionConfig.easeOut,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 pr-8 text-[14px] leading-[24px] text-muted">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
