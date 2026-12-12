"use client";

import React, { useState } from "react";
import { Reorder } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  GripVertical,
  Plus,
  Trash2,
} from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TagInput } from "@/components/ui/TagInput";
import { Button } from "@/components/ui/Button";
import { motionConfig } from "@/lib/design-tokens";
import type { ProjectItem, ProjectStatus } from "@/types/readme";

interface StepProjectsProps {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
  errors: Partial<Record<string, string>>;
  onRemoveWithUndo?: (removed: ProjectItem, index: number) => void;
}

const STATUS_OPTIONS: { value: ProjectStatus; label: string }[] = [
  { value: "live", label: "Live" },
  { value: "in progress", label: "In progress" },
  { value: "private", label: "Private" },
];

const STATUS_BADGE: Record<ProjectStatus, string> = {
  live: "bg-success/10 text-success",
  "in progress": "bg-warning/10 text-warning",
  private: "bg-subtleBg text-muted",
};

function createEmptyProject(): ProjectItem {
  return {
    id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: "",
    dates: "",
    description: "",
    techStack: [],
    repoLink: "",
    status: "live",
  };
}

export function StepProjects({
  projects,
  onChange,
  errors,
  onRemoveWithUndo,
}: StepProjectsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    projects[0]?.id ?? null
  );

  const addProject = () => {
    if (projects.length >= 10) return;
    const item = createEmptyProject();
    onChange([...projects, item]);
    setExpandedId(item.id);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const removeProject = (index: number) => {
    const target = projects[index];
    onChange(projects.filter((_, i) => i !== index));
    if (target) {
      onRemoveWithUndo?.(target, index);
    }
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChange(copy);
  };

  if (projects.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-hairline bg-surface p-8 text-center">
        <p className="text-[14px] font-medium text-ink">No projects added</p>
        <p className="mt-1 text-[13px] text-muted">
          Add up to 10 repositories or systems to feature in a two-column
          table.
        </p>
        <div className="mt-4 flex justify-center">
          <Button variant="secondary" onClick={addProject}>
            <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Add project
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Reorder.Group
        axis="y"
        values={projects}
        onReorder={onChange}
        className="divide-y divide-hairline overflow-hidden rounded-card border border-hairline bg-surface"
      >
        {projects.map((project, index) => {
          const hasRowError = Boolean(
            errors[`projects.${index}.name`] ||
              errors[`projects.${index}.description`] ||
              errors[`projects.${index}.repoLink`]
          );
          const isOpen = expandedId === project.id || hasRowError;

          return (
            <Reorder.Item
              key={project.id}
              value={project}
              transition={motionConfig.springList}
              className="bg-surface"
            >
              {/* Compact sortable row header */}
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
                      setExpandedId(isOpen && !hasRowError ? null : project.id)
                    }
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span className="truncate text-[14px] font-medium text-ink">
                      {project.name.trim() || `Untitled project ${index + 1}`}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium capitalize ${STATUS_BADGE[project.status]}`}
                    >
                      {project.status}
                    </span>
                    {project.techStack.length > 0 && (
                      <span className="hidden truncate font-mono text-[11px] text-muted sm:inline">
                        {project.techStack.slice(0, 3).join(", ")}
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveProject(index, -1)}
                    aria-label={`Move project ${index + 1} up`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-subtleBg hover:text-ink disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    disabled={index === projects.length - 1}
                    onClick={() => moveProject(index, 1)}
                    aria-label={`Move project ${index + 1} down`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-subtleBg hover:text-ink disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(index)}
                    aria-label={`Remove project ${index + 1}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-danger/10 hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isOpen && !hasRowError ? null : project.id)
                    }
                    aria-label={isOpen ? "Collapse project" : "Expand project"}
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

              {/* Inline expanded form */}
              {isOpen && (
                <div className="space-y-4 border-t border-hairline bg-canvas/40 px-4 py-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label="Project name"
                      placeholder="PulseQueue"
                      value={project.name}
                      onChange={(e) =>
                        updateProject(project.id, { name: e.target.value })
                      }
                      error={errors[`projects.${index}.name`]}
                      required
                    />
                    <Input
                      label="Dates"
                      placeholder="Jan 2025 – Present"
                      value={project.dates}
                      onChange={(e) =>
                        updateProject(project.id, { dates: e.target.value })
                      }
                      optional
                    />
                  </div>

                  <Textarea
                    label="Description"
                    placeholder="What problem does it solve and how did you build it?"
                    value={project.description}
                    onChange={(e) =>
                      updateProject(project.id, { description: e.target.value })
                    }
                    error={errors[`projects.${index}.description`]}
                    required
                  />

                  <TagInput
                    label="Tech stack"
                    tags={project.techStack}
                    onChange={(nextStack) =>
                      updateProject(project.id, { techStack: nextStack })
                    }
                    placeholder="Add technology, e.g. Go"
                    maxTags={15}
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                    <Input
                      label="Repository or live link"
                      type="url"
                      placeholder="https://github.com/username/repo"
                      value={project.repoLink}
                      onChange={(e) =>
                        updateProject(project.id, { repoLink: e.target.value })
                      }
                      error={errors[`projects.${index}.repoLink`]}
                      optional
                    />

                    <div className="space-y-1.5">
                      <span className="block text-[13px] font-medium text-ink">
                        Status
                      </span>
                      <SegmentedControl
                        ariaLabel={`Project ${index + 1} status`}
                        value={project.status}
                        onChange={(status) =>
                          updateProject(project.id, { status })
                        }
                        options={STATUS_OPTIONS}
                      />
                    </div>
                  </div>
                </div>
              )}
            </Reorder.Item>
          );
        })}
      </Reorder.Group>

      {projects.length < 10 && (
        <Button variant="secondary" size="sm" onClick={addProject}>
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Add project
        </Button>
      )}
    </div>
  );
}
