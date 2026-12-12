"use client";

import React from "react";
import { TagInput } from "@/components/ui/TagInput";
import { SKILL_CATEGORIES } from "@/lib/skill-suggestions";
import type { SkillsInfo } from "@/types/readme";

interface StepSkillsProps {
  value: SkillsInfo;
  onChange: (next: SkillsInfo) => void;
}

export function StepSkills({ value, onChange }: StepSkillsProps) {
  return (
    <div className="divide-y divide-hairline">
      {SKILL_CATEGORIES.map((category, idx) => (
        <div
          key={category.key}
          className={idx === 0 ? "pb-5" : "py-5 last:pb-0"}
        >
          <TagInput
            label={category.label}
            tags={value[category.key]}
            onChange={(nextTags) =>
              onChange({ ...value, [category.key]: nextTags })
            }
            suggestions={category.suggestions}
            placeholder={category.placeholder}
          />
        </div>
      ))}
    </div>
  );
}
