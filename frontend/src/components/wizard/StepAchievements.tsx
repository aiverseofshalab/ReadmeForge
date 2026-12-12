"use client";

import React, { useState } from "react";
import { Reorder } from "framer-motion";
import { ChevronDown, GripVertical, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Button } from "@/components/ui/Button";
import { motionConfig } from "@/lib/design-tokens";
import type { AchievementCategory, AchievementItem } from "@/types/readme";

interface StepAchievementsProps {
  achievements: AchievementItem[];
  onChange: (next: AchievementItem[]) => void;
  errors: Partial<Record<string, string>>;
  onRemoveWithUndo?: (removed: AchievementItem, index: number) => void;
}

const CATEGORY_OPTIONS: { value: AchievementCategory; label: string }[] = [
  { value: "hackathon", label: "Hackathon" },
  { value: "certification", label: "Certification" },
  { value: "award", label: "Award" },
];

function createEmptyAchievement(): AchievementItem {
  return {
    id: `ach-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category: "certification",
    title: "",
    issuerOrEvent: "",
    date: "",
    detail: "",
  };
}

export function StepAchievements({
  achievements,
  onChange,
  errors,
  onRemoveWithUndo,
}: StepAchievementsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    achievements[0]?.id ?? null
  );

  const addAchievement = () => {
    if (achievements.length >= 15) return;
    const item = createEmptyAchievement();
    onChange([...achievements, item]);
    setExpandedId(item.id);
  };

  const updateItem = (id: string, patch: Partial<AchievementItem>) => {
    onChange(
      achievements.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (index: number) => {
    const target = achievements[index];
    onChange(achievements.filter((_, i) => i !== index));
    if (target) {
      onRemoveWithUndo?.(target, index);
    }
  };

  if (achievements.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-hairline bg-surface p-8 text-center">
        <p className="text-[14px] font-medium text-ink">
          No achievements added
        </p>
        <p className="mt-1 text-[13px] text-muted">
          Add hackathons, certifications, or awards, or leave empty to omit this
          section.
        </p>
        <div className="mt-4 flex justify-center">
          <Button variant="secondary" onClick={addAchievement}>
            <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Add achievement
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Reorder.Group
        axis="y"
        values={achievements}
        onReorder={onChange}
        className="divide-y divide-hairline overflow-hidden rounded-card border border-hairline bg-surface"
      >
        {achievements.map((item, index) => {
          const hasRowError = Boolean(errors[`achievements.${index}.title`]);
          const isOpen = expandedId === item.id || hasRowError;

          return (
            <Reorder.Item
              key={item.id}
              value={item}
              transition={motionConfig.springList}
              className="bg-surface"
            >
              <div className="flex min-h-[48px] items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span
                    className="cursor-grab text-subtle hover:text-muted active:cursor-grabbing"
                    aria-hidden="true"
                  >
                    <GripVertical className="h-4 w-4" strokeWidth={1.5} />
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isOpen && !hasRowError ? null : item.id)
                    }
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span className="truncate text-[14px] font-medium text-ink">
                      {item.title.trim() || `Untitled item ${index + 1}`}
                    </span>
                    <span className="shrink-0 rounded border border-hairline bg-subtleBg px-1.5 py-0.5 text-[11px] capitalize text-muted">
                      {item.category}
                    </span>
                    {item.date && (
                      <span className="hidden text-[12px] text-subtle sm:inline">
                        {item.date}
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    aria-label={`Remove achievement ${index + 1}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-danger/10 hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isOpen && !hasRowError ? null : item.id)
                    }
                    aria-label={isOpen ? "Collapse item" : "Expand item"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-subtleBg hover:text-ink"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-4 border-t border-hairline bg-canvas/40 px-4 py-4">
                  <div className="space-y-1.5">
                    <span className="block text-[13px] font-medium text-ink">
                      Category
                    </span>
                    <SegmentedControl
                      ariaLabel={`Achievement ${index + 1} category`}
                      value={item.category}
                      onChange={(category) => updateItem(item.id, { category })}
                      options={CATEGORY_OPTIONS}
                    />
                  </div>

                  <Input
                    label="Title"
                    placeholder="AWS Certified Developer – Associate"
                    value={item.title}
                    onChange={(e) =>
                      updateItem(item.id, { title: e.target.value })
                    }
                    error={errors[`achievements.${index}.title`]}
                    required
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label="Issuer or event"
                      placeholder="Amazon Web Services"
                      value={item.issuerOrEvent}
                      onChange={(e) =>
                        updateItem(item.id, { issuerOrEvent: e.target.value })
                      }
                      optional
                    />
                    <Input
                      label="Date"
                      placeholder="Jul 2024"
                      value={item.date}
                      onChange={(e) =>
                        updateItem(item.id, { date: e.target.value })
                      }
                      optional
                    />
                  </div>

                  <Input
                    label="Short note"
                    placeholder="Optional outcome or context"
                    value={item.detail}
                    onChange={(e) =>
                      updateItem(item.id, { detail: e.target.value })
                    }
                    optional
                  />
                </div>
              )}
            </Reorder.Item>
          );
        })}
      </Reorder.Group>

      {achievements.length < 15 && (
        <Button variant="secondary" size="sm" onClick={addAchievement}>
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Add achievement
        </Button>
      )}
    </div>
  );
}
