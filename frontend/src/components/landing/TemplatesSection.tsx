import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TEMPLATES = [
  {
    name: "Navy and Sky",
    description: "Deep slate-navy banners with sky-blue status badges.",
    banner: "#0B2545",
    accent: "#38BDF8",
    text: "#F8FAFC",
    stats: "tokyonight",
  },
  {
    name: "Minimal Light",
    description: "Soft paper header with crisp monochrome typography.",
    banner: "#F4F4F5",
    accent: "#18181B",
    text: "#18181B",
    stats: "default",
  },
  {
    name: "Mono",
    description: "Graphite dark surfaces with neutral zinc accents.",
    banner: "#18181B",
    accent: "#A1A1AA",
    text: "#FAFAFA",
    stats: "dark",
  },
  {
    name: "Sunset",
    description: "Warm espresso header paired with amber highlights.",
    banner: "#431407",
    accent: "#FB923C",
    text: "#FFF7ED",
    stats: "gruvbox",
  },
];

export function TemplatesSection() {
  return (
    <section
      id="templates"
      className="border-t border-hairline py-20 lg:py-[120px]"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-accentInk">
              Templates
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              Four palettes designed for readability.
            </h2>
          </div>
          <Link
            href="/builder"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-accentInk hover:underline"
          >
            <span>Try all themes in builder</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEMPLATES.map((tpl) => (
            <Link
              key={tpl.name}
              href={`/builder?theme=${encodeURIComponent(tpl.name)}`}
              className="group flex flex-col justify-between rounded-card border border-hairline bg-surface p-4 shadow-card transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div
                  className="rounded-[8px] border border-hairline p-3.5"
                  style={{ backgroundColor: tpl.banner, color: tpl.text }}
                >
                  <div className="text-[13px] font-semibold">Aarav Mehta</div>
                  <div className="mt-0.5 text-[11px] opacity-75">
                    Software Engineer
                  </div>
                  <div className="mt-3 flex gap-1.5">
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                      style={{
                        backgroundColor: tpl.accent,
                        color: tpl.banner === "#F4F4F5" ? "#FFFFFF" : "#0F1115",
                      }}
                    >
                      TypeScript
                    </span>
                    <span className="rounded border border-current/20 px-1.5 py-0.5 font-mono text-[10px] opacity-80">
                      {tpl.stats}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-[15px] font-semibold text-ink group-hover:text-accentInk transition-colors">
                  {tpl.name}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {tpl.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-[12px] font-medium text-muted group-hover:text-ink">
                <span>Use template</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
