"use client";

import React from "react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import type {
  ReadmeTheme,
  ReadmeTone,
  StyleConfig,
  StyleOptions,
} from "@/types/readme";

interface StepStyleProps {
  value: StyleConfig;
  onChange: (next: StyleConfig) => void;
}

const THEME_OPTIONS: { value: ReadmeTheme; label: string; swatch: string }[] = [
  { value: "Navy and Sky", label: "Navy and Sky", swatch: "#0B2545" },
  { value: "Minimal Light", label: "Minimal Light", swatch: "#E4E4E7" },
  { value: "Mono", label: "Mono", swatch: "#18181B" },
  { value: "Sunset", label: "Sunset", swatch: "#7C2D12" },
];

const TONE_OPTIONS: { value: ReadmeTone; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "bold", label: "Bold" },
];

const WIDGET_OPTIONS: {
  key: keyof StyleOptions;
  label: string;
  description: string;
}[] = [
  {
    key: "githubStats",
    label: "GitHub stats card",
    description: "Total stars, commits, pull requests, and issues.",
  },
  {
    key: "streak",
    label: "Contribution streak",
    description: "Current and longest consecutive coding streak.",
  },
  {
    key: "trophies",
    label: "Profile trophies",
    description: "Milestone badges for repositories and stars.",
  },
  {
    key: "activityGraph",
    label: "Activity graph",
    description: "30-day commit frequency chart.",
  },
  {
    key: "typingAnimation",
    label: "Typing SVG headline",
    description: "Animated subtitle cycling through your core focus areas.",
  },
  {
    key: "profileViews",
    label: "Profile views counter",
    description: "Compact visitor counter badge at the top.",
  },
  {
    key: "openToWork",
    label: "Open to Work badge",
    description: "Highlights availability for new engineering roles.",
  },
];

export function StepStyle({ value, onChange }: StepStyleProps) {
  const toggleOption = (key: keyof StyleOptions, checked: boolean) => {
    onChange({
      ...value,
      options: {
        ...value.options,
        [key]: checked,
      },
    });
  };

  return (
    <div className="divide-y divide-hairline">
      <div className="space-y-5 pb-6">
        <div className="space-y-2">
          <span className="block text-[13px] font-medium text-ink">
            README color theme
          </span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="README color theme">
            {THEME_OPTIONS.map((option) => {
              const selected = value.theme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange({ ...value, theme: option.value })}
                  className={`flex h-10 items-center gap-2.5 rounded-control border px-3 text-left text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    selected
                      ? "border-accent bg-surface text-ink shadow-card"
                      : "border-hairline bg-surface text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-hairline"
                    style={{ backgroundColor: option.swatch }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-[13px] font-medium text-ink">
            Writing tone
          </span>
          <SegmentedControl
            ariaLabel="Writing tone"
            value={value.tone}
            onChange={(tone) => onChange({ ...value, tone })}
            options={TONE_OPTIONS}
          />
        </div>
      </div>

      <div className="pt-6">
        <div className="mb-2">
          <h2 className="text-[14px] font-semibold text-ink">
            Widgets and badges
          </h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Select which optional GitHub cards to include.
          </p>
        </div>

        <div className="divide-y divide-hairline">
          {WIDGET_OPTIONS.map((item) => (
            <ToggleSwitch
              key={item.key}
              label={item.label}
              description={item.description}
              checked={value.options[item.key]}
              onChange={(checked) => toggleOption(item.key, checked)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
