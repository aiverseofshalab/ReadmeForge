"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { motionConfig } from "@/lib/design-tokens";

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: ToggleSwitchProps) {
  const labelId = useId();
  const descId = useId();

  return (
    <div className="flex min-h-[48px] items-center justify-between gap-4 py-2.5">
      <div className="min-w-0 flex-1">
        <span
          id={labelId}
          className="block text-[14px] font-medium text-ink leading-snug"
        >
          {label}
        </span>
        {description && (
          <span
            id={descId}
            className="mt-0.5 block text-[12px] text-muted leading-snug"
          >
            {description}
          </span>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={description ? descId : undefined}
        onClick={() => onChange(!checked)}
        className="relative inline-flex min-h-[36px] min-w-[44px] shrink-0 items-center justify-end rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <span
          className={`relative inline-flex h-[22px] w-[38px] items-center rounded-full p-[2px] transition-colors duration-150 ${
            checked ? "bg-accent" : "bg-hairline"
          }`}
        >
          <motion.span
            layout
            transition={motionConfig.springPanel}
            className={`h-[18px] w-[18px] rounded-full bg-white shadow-card ${
              checked ? "ml-auto" : "mr-auto"
            }`}
          />
        </span>
      </button>
    </div>
  );
}
