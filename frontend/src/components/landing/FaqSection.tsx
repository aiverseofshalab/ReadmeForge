"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Does ReadmeForge invent projects, employers, or metrics?",
    a: "No. Every generated README uses only the facts you enter. Any optional field or section you leave empty is omitted cleanly.",
  },
  {
    q: "Where do I publish the downloaded README.md file?",
    a: "Create a public GitHub repository whose name matches your GitHub username, then commit README.md at the root of that repository.",
  },
  {
    q: "Can I edit or shorten the README after generation?",
    a: "Yes. Use the Refine bar docked beneath the preview to request changes such as shorter descriptions, a more minimal layout, or section reordering.",
  },
  {
    q: "Do I need an account to save my work?",
    a: "No account is needed. Your draft, project title, and current step save automatically in browser localStorage.",
  },
  {
    q: "Are GitHub stats widgets mandatory?",
    a: "No. You can toggle GitHub stats, streak cards, trophies, activity graphs, typing SVG, profile views, and the Open to Work badge individually.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-hairline py-20 lg:py-[120px]">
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
              Details on privacy, GitHub publishing, and editing generated
              profiles.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline border-y border-hairline">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accentInk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

                    {isOpen && (
                      <p className="pb-5 pr-8 text-[14px] leading-[24px] text-muted">
                        {item.a}
                      </p>
                    )}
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
