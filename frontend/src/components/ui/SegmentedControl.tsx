"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { motionConfig } from "@/lib/design-tokens";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  className = "",
}: SegmentedControlProps<T>) {
  const layoutGroupId = useId();

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`inline-flex w-full rounded-control border border-hairline bg-subtleBg p-0.5 ${className}`}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={`relative flex-1 rounded-[6px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              size === "sm"
                ? "h-7 px-2.5 text-[12px]"
                : "h-9 px-3 text-[13px]"
            } ${selected ? "text-ink" : "text-muted hover:text-ink"}`}
          >
            {selected && (
              <motion.span
                layoutId={`segment-${layoutGroupId}`}
                transition={motionConfig.springPanel}
                className="absolute inset-0 rounded-[6px] border border-hairline bg-surface shadow-card"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 truncate">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
