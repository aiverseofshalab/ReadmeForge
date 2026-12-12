"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Cpu,
  Eye,
  FileText,
  FolderGit2,
  Link2,
  PanelLeftClose,
  PanelLeftOpen,
  PencilLine,
  SlidersHorizontal,
  User,
} from "lucide-react";
import { WorkspaceTopBar } from "@/components/builder/WorkspaceTopBar";
import {
  CommandPalette,
  type CommandItem,
} from "@/components/builder/CommandPalette";
import { StepBasics } from "@/components/wizard/StepBasics";
import { StepSkills } from "@/components/wizard/StepSkills";
import { StepProjects } from "@/components/wizard/StepProjects";
import { StepAchievements } from "@/components/wizard/StepAchievements";
import { StepContact } from "@/components/wizard/StepContact";
import { StepStyle } from "@/components/wizard/StepStyle";
import {
  PreviewPane,
  type PreviewTab,
} from "@/components/studio/PreviewPane";
import { Button } from "@/components/ui/Button";
import { SheetModal } from "@/components/ui/SheetModal";
import { ToastPill } from "@/components/ui/ToastPill";
import { useDraftStorage } from "@/hooks/useDraftStorage";
import { useReadmeStream } from "@/hooks/useReadmeStream";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import {
  buildTemplateDraftMarkdown,
  getTemplateById,
  README_TEMPLATES,
} from "@/lib/templates";
import type {
  AchievementItem,
  ProjectItem,
  ReadmeFormData,
  ReadmeTemplateId,
  WizardStepIndex,
} from "@/types/readme";

const STEP_META: {
  title: string;
  subtitle: string;
  Icon: typeof User;
}[] = [
  {
    title: "Basics",
    subtitle: "Name, GitHub username, target role, and education.",
    Icon: User,
  },
  {
    title: "Skills",
    subtitle: "Languages, frameworks, databases, and tooling.",
    Icon: Cpu,
  },
  {
    title: "Projects",
    subtitle: "Drag rows to reorder how projects appear in your README.",
    Icon: FolderGit2,
  },
  {
    title: "Achievements",
    subtitle: "Hackathons, certifications, and awards.",
    Icon: Award,
  },
  {
    title: "Contact",
    subtitle: "Links for recruiters and collaborators.",
    Icon: Link2,
  },
  {
    title: "Template & Style",
    subtitle: "Layout structure, color palette, writing tone, and widgets.",
    Icon: SlidersHorizontal,
  },
];

const GITHUB_USER_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const HTTP_URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep(
  stepIndex: WizardStepIndex,
  data: ReadmeFormData
): Partial<Record<string, string>> {
  const errors: Partial<Record<string, string>> = {};

  if (stepIndex === 0) {
    if (!data.basics.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }
    const gh = data.basics.githubUsername.trim();
    if (!gh) {
      errors.githubUsername = "Please enter your GitHub username.";
    } else if (!GITHUB_USER_RE.test(gh)) {
      errors.githubUsername =
        "Use letters, numbers, and single hyphens between characters.";
    }
    if (!data.basics.jobTitle.trim()) {
      errors.jobTitle = "Please enter your desired job title.";
    }
  }

  if (stepIndex === 2) {
    data.projects.forEach((proj, idx) => {
      if (!proj.name.trim()) {
        errors[`projects.${idx}.name`] = "Project name is required.";
      }
      if (!proj.description.trim()) {
        errors[`projects.${idx}.description`] = "Project description is required.";
      }
      if (proj.repoLink.trim() && !HTTP_URL_RE.test(proj.repoLink.trim())) {
        errors[`projects.${idx}.repoLink`] =
          "Enter a valid link starting with http:// or https://.";
      }
    });
  }

  if (stepIndex === 3) {
    data.achievements.forEach((ach, idx) => {
      if (!ach.title.trim()) {
        errors[`achievements.${idx}.title`] = "Achievement title is required.";
      }
    });
  }

  if (stepIndex === 4) {
    if (
      data.contact.linkedin.trim() &&
      !HTTP_URL_RE.test(data.contact.linkedin.trim())
    ) {
      errors["contact.linkedin"] =
        "Enter a valid LinkedIn URL starting with http:// or https://.";
    }
    if (
      data.contact.portfolio.trim() &&
      !HTTP_URL_RE.test(data.contact.portfolio.trim())
    ) {
      errors["contact.portfolio"] =
        "Enter a valid portfolio URL starting with http:// or https://.";
    }
    if (
      data.contact.email.trim() &&
      !EMAIL_RE.test(data.contact.email.trim())
    ) {
      errors["contact.email"] = "Please enter a valid email address.";
    }
    data.contact.otherLinks.forEach((link, idx) => {
      if (link.label.trim() && !HTTP_URL_RE.test(link.url.trim())) {
        errors[`contact.otherLinks.${idx}.url`] =
          "Enter a valid URL starting with http:// or https://.";
      }
    });
  }

  return errors;
}

function getStepCompletion(data: ReadmeFormData): boolean[] {
  const basicsOk =
    Boolean(data.basics.fullName.trim()) &&
    GITHUB_USER_RE.test(data.basics.githubUsername.trim()) &&
    Boolean(data.basics.jobTitle.trim());

  const skillsCount = Object.values(data.skills).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const skillsOk = skillsCount > 0;
  const projectsOk =
    data.projects.length > 0 &&
    data.projects.every((p) => p.name.trim() && p.description.trim());
  const achievementsOk =
    data.achievements.length > 0 &&
    data.achievements.every((a) => a.title.trim());
  const contactOk = Boolean(
    data.contact.linkedin.trim() ||
      data.contact.twitter.trim() ||
      data.contact.email.trim() ||
      data.contact.portfolio.trim() ||
      data.contact.otherLinks.length > 0
  );
  const styleOk = Boolean(data.style.theme && data.style.tone);

  return [basicsOk, skillsOk, projectsOk, achievementsOk, contactOk, styleOk];
}

function ProgressRing({ completed, total }: { completed: number; total: number }) {
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const progress = (completed / total) * circumference;

  return (
    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
      <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="2.5"
        />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-all duration-200"
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold text-ink">
        {completed}/{total}
      </span>
    </div>
  );
}

export function BuilderWorkspace() {
  const {
    formData,
    setFormData,
    step,
    setStep,
    projectName,
    setProjectName,
    templateId,
    setTemplateId,
    lastSavedAt,
    hydrated,
    loadExampleData,
    restoreSnapshot,
    resetDraft,
  } = useDraftStorage();

  const {
    markdown,
    previousMarkdown,
    setMarkdown,
    status,
    errorMessage,
    generate,
    refine,
    cancel,
    resetResult,
  } = useReadmeStream();

  const { updateTheme } = useTheme();
  const { toast, showToast, dismissToast } = useToast();

  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [previewTab, setPreviewTab] = useState<PreviewTab>("preview");
  const [mobilePane, setMobilePane] = useState<"editor" | "preview">("editor");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [templateChangedPending, setTemplateChangedPending] = useState(false);

  const handleSelectTemplate = useCallback(
    (nextId: ReadmeTemplateId, notify = true) => {
      const spec = getTemplateById(nextId);
      setTemplateId(nextId);
      setFormData((prev) => ({
        ...prev,
        style: structuredClone(spec.compatibleStyle),
      }));
      if (markdown.trim()) {
        setTemplateChangedPending(true);
      }
      if (notify) {
        showToast(`Selected ${spec.name} template`, "success");
      }
    },
    [markdown, setFormData, setTemplateId, showToast]
  );

  // Support optional ?template= and ?example=1 deep links from landing page
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    const tplParam = params.get("template") as ReadmeTemplateId | null;
    const exampleParam = params.get("example");

    if (exampleParam === "1") {
      loadExampleData();
    }
    if (tplParam && README_TEMPLATES.some((t) => t.id === tplParam)) {
      const spec = getTemplateById(tplParam);
      setTemplateId(tplParam);
      setFormData((prev) => ({
        ...prev,
        style: structuredClone(spec.compatibleStyle),
      }));
    }
  }, [hydrated, loadExampleData, setFormData, setTemplateId]);

  // Global Cmd/Ctrl+K listener
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const completionStates = useMemo(
    () => getStepCompletion(formData),
    [formData]
  );
  const completedCount = completionStates.filter(Boolean).length;

  const handleGenerate = useCallback(async () => {
    const basicsErrors = validateStep(0, formData);
    const projectErrors = validateStep(2, formData);
    const achErrors = validateStep(3, formData);
    const contactErrors = validateStep(4, formData);
    const merged = {
      ...basicsErrors,
      ...projectErrors,
      ...achErrors,
      ...contactErrors,
    };

    if (Object.keys(merged).length > 0) {
      setErrors(merged);
      if (Object.keys(basicsErrors).length > 0) setStep(0);
      else if (Object.keys(projectErrors).length > 0) setStep(2);
      else if (Object.keys(achErrors).length > 0) setStep(3);
      else if (Object.keys(contactErrors).length > 0) setStep(4);

      showToast("Please resolve the highlighted fields before generating.", "error");
      return;
    }

    setErrors({});
    setTemplateChangedPending(false);
    setMobilePane("preview");
    await generate(formData);
  }, [formData, generate, setStep, showToast]);

  const handleNextStep = useCallback(() => {
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      showToast("Please check the highlighted fields.", "error");
      return;
    }
    setErrors({});
    if (step < 5) {
      setStep((step + 1) as WizardStepIndex);
    } else {
      void handleGenerate();
    }
  }, [formData, handleGenerate, setStep, showToast, step]);

  const handlePreviewTemplateBlueprint = useCallback(() => {
    const blueprint = buildTemplateDraftMarkdown(formData, templateId);
    setMarkdown(blueprint);
    setTemplateChangedPending(false);
    setMobilePane("preview");
    showToast(`Loaded ${getTemplateById(templateId).name} blueprint`, "success");
  }, [formData, setMarkdown, showToast, templateId]);

  const handleRestructureToTemplate = useCallback(async () => {
    const spec = getTemplateById(templateId);
    setTemplateChangedPending(false);
    await refine(spec.refineInstruction);
  }, [refine, templateId]);

  const handleCopy = useCallback(async () => {
    if (!markdown.trim()) return;
    try {
      await navigator.clipboard.writeText(markdown);
      showToast("Copied Markdown to clipboard", "success");
    } catch {
      showToast("Unable to copy automatically.", "error");
    }
  }, [markdown, showToast]);

  const handleDownload = useCallback(() => {
    if (!markdown.trim()) return;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded README.md", "success");
  }, [markdown, showToast]);

  const handleLoadExample = useCallback(() => {
    const previous = structuredClone(formData);
    loadExampleData();
    setErrors({});
    showToast("Loaded sample profile", "success", {
      actionLabel: "Undo",
      onAction: () => restoreSnapshot(previous),
    });
  }, [formData, loadExampleData, restoreSnapshot, showToast]);

  const handleRemoveProjectWithUndo = useCallback(
    (removed: ProjectItem, index: number) => {
      showToast(`Removed "${removed.name || "project"}"`, "default", {
        actionLabel: "Undo",
        onAction: () => {
          setFormData((prev) => {
            const copy = [...prev.projects];
            copy.splice(index, 0, removed);
            return { ...prev, projects: copy };
          });
        },
      });
    },
    [setFormData, showToast]
  );

  const handleRemoveAchievementWithUndo = useCallback(
    (removed: AchievementItem, index: number) => {
      showToast(`Removed "${removed.title || "item"}"`, "default", {
        actionLabel: "Undo",
        onAction: () => {
          setFormData((prev) => {
            const copy = [...prev.achievements];
            copy.splice(index, 0, removed);
            return { ...prev, achievements: copy };
          });
        },
      });
    },
    [setFormData, showToast]
  );

  const handleConfirmReset = () => {
    const previous = structuredClone(formData);
    resetDraft();
    resetResult();
    setErrors({});
    setTemplateChangedPending(false);
    setConfirmResetOpen(false);
    showToast("Cleared saved draft", "default", {
      actionLabel: "Undo",
      onAction: () => restoreSnapshot(previous),
    });
  };

  const commands: CommandItem[] = useMemo(
    () => [
      ...STEP_META.map((item, idx) => ({
        id: `step-${idx}`,
        group: "Go to step",
        label: item.title,
        shortcut: `${idx + 1}`,
        onSelect: () => {
          setErrors({});
          setStep(idx as WizardStepIndex);
          setMobilePane("editor");
        },
      })),
      ...README_TEMPLATES.map((tpl) => ({
        id: `tpl-${tpl.id}`,
        group: "Template",
        label: `Use ${tpl.name}`,
        onSelect: () => handleSelectTemplate(tpl.id),
      })),
      {
        id: "generate",
        group: "Action",
        label: "Generate README",
        onSelect: () => void handleGenerate(),
      },
      {
        id: "blueprint",
        group: "Action",
        label: "Preview template blueprint",
        onSelect: handlePreviewTemplateBlueprint,
      },
      {
        id: "example",
        group: "Action",
        label: "Load example data",
        onSelect: handleLoadExample,
      },
      {
        id: "copy",
        group: "Export",
        label: "Copy Markdown",
        onSelect: () => void handleCopy(),
      },
      {
        id: "download",
        group: "Export",
        label: "Download README.md",
        onSelect: handleDownload,
      },
      {
        id: "tab-preview",
        group: "View",
        label: "Show Preview tab",
        onSelect: () => {
          setPreviewTab("preview");
          setMobilePane("preview");
        },
      },
      {
        id: "tab-raw",
        group: "View",
        label: "Show Markdown editor tab",
        onSelect: () => {
          setPreviewTab("raw");
          setMobilePane("preview");
        },
      },
      {
        id: "tab-diff",
        group: "View",
        label: "Show Diff tab",
        onSelect: () => {
          setPreviewTab("diff");
          setMobilePane("preview");
        },
      },
      {
        id: "theme-light",
        group: "Theme",
        label: "Switch to Light theme",
        onSelect: () => updateTheme("light"),
      },
      {
        id: "theme-dark",
        group: "Theme",
        label: "Switch to Dark theme",
        onSelect: () => updateTheme("dark"),
      },
    ],
    [
      handleCopy,
      handleDownload,
      handleGenerate,
      handleLoadExample,
      handlePreviewTemplateBlueprint,
      handleSelectTemplate,
      setStep,
      updateTheme,
    ]
  );

  const activeMeta = STEP_META[step];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-canvas">
        <WorkspaceTopBar
          projectName={projectName}
          onProjectNameChange={setProjectName}
          lastSavedAt={lastSavedAt}
          hasMarkdown={Boolean(markdown.trim())}
          previewTab={previewTab}
          onPreviewTabChange={setPreviewTab}
          onOpenPalette={() => setPaletteOpen(true)}
          onCopy={() => void handleCopy()}
          onDownload={handleDownload}
          onLoadExample={handleLoadExample}
          onRequestReset={() => setConfirmResetOpen(true)}
        />

        <ToastPill toast={toast} onDismiss={dismissToast} />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          commands={commands}
        />

        {/* Mobile / Tablet compact top stepper & Editor/Preview toggle */}
        <div className="border-b border-hairline bg-surface px-4 py-2.5 lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {STEP_META.map((item, idx) => {
                const active = step === idx && mobilePane === "editor";
                const done = completionStates[idx];
                const StepIcon = item.Icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep(idx as WizardStepIndex);
                      setMobilePane("editor");
                    }}
                    className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-control border px-2.5 text-[12px] font-medium ${
                      active
                        ? "border-accent bg-accent/10 text-accentInk"
                        : "border-hairline bg-subtleBg text-muted"
                    }`}
                  >
                    {done ? (
                      <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                    ) : (
                      <StepIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setMobilePane((p) => (p === "editor" ? "preview" : "editor"))
              }
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-control bg-accent px-3 text-[12px] font-medium text-white"
            >
              {mobilePane === "editor" ? (
                <>
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Preview</span>
                </>
              ) : (
                <>
                  <PencilLine className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Editor</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Balanced 3-pane workspace */}
        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-5 pb-24 sm:px-6 lg:py-6 lg:pb-8">
          {!hydrated ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[212px_1fr_1.12fr]">
              <div className="h-64 animate-pulse rounded-card border border-hairline bg-surface" />
              <div className="h-96 animate-pulse rounded-card border border-hairline bg-surface" />
              <div className="h-96 animate-pulse rounded-card border border-hairline bg-surface" />
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 items-start gap-5 ${
                sidebarCollapsed
                  ? "lg:grid-cols-[52px_minmax(0,1fr)_minmax(0,1.12fr)]"
                  : "lg:grid-cols-[212px_minmax(0,1fr)_minmax(0,1.12fr)]"
              }`}
            >
              {/* Left Sidebar (Desktop) */}
              <aside
                aria-label="Builder sections"
                className="hidden lg:sticky lg:top-20 lg:flex lg:flex-col lg:gap-4"
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  {!sidebarCollapsed && (
                    <div className="flex items-center gap-2.5">
                      <ProgressRing
                        completed={completedCount}
                        total={STEP_META.length}
                      />
                      <div>
                        <div className="text-[13px] font-semibold text-ink">
                          Workspace
                        </div>
                        <div className="text-[12px] text-muted">
                          {completedCount} of {STEP_META.length} ready
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed((c) => !c)}
                    title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted hover:bg-subtleBg hover:text-ink"
                  >
                    {sidebarCollapsed ? (
                      <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>

                <nav aria-label="Workspace steps" className="space-y-1">
                  {STEP_META.map((item, idx) => {
                    const active = step === idx;
                    const done = completionStates[idx];
                    const StepIcon = item.Icon;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        title={item.title}
                        onClick={() => {
                          setErrors({});
                          setStep(idx as WizardStepIndex);
                        }}
                        className={`flex w-full items-center justify-between rounded-control px-2.5 py-2 text-left text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active
                            ? "border border-hairline bg-surface text-ink shadow-card"
                            : "border border-transparent text-muted hover:bg-subtleBg hover:text-ink"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <StepIcon
                            className={`h-4 w-4 shrink-0 ${
                              active ? "text-accentInk" : "text-subtle"
                            }`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          {!sidebarCollapsed && <span>{item.title}</span>}
                        </span>
                        {!sidebarCollapsed && done && (
                          <Check
                            className="h-3.5 w-3.5 text-success"
                            strokeWidth={2}
                            aria-label="Completed"
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>

                {!sidebarCollapsed && (
                  <div className="space-y-2 border-t border-hairline pt-4">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => void handleGenerate()}
                      className="w-full"
                    >
                      Generate README
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleLoadExample}
                      className="w-full"
                    >
                      <FileText
                        className="h-3.5 w-3.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>Load example</span>
                    </Button>
                  </div>
                )}
              </aside>

              {/* Center Editing Canvas */}
              <section
                aria-label={activeMeta.title}
                className={`rounded-card border border-hairline bg-surface p-5 shadow-card sm:p-6 ${
                  mobilePane === "preview" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
                  <div>
                    <div className="text-[12px] font-medium text-accentInk">
                      {activeMeta.title} · Step {step + 1} of {STEP_META.length}
                    </div>
                    <h1 className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-ink">
                      {activeMeta.title}
                    </h1>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {activeMeta.subtitle}
                    </p>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleLoadExample}
                    className="lg:hidden"
                  >
                    Load example
                  </Button>
                </div>

                {step === 0 && (
                  <StepBasics
                    value={formData.basics}
                    onChange={(basics) => setFormData({ ...formData, basics })}
                    errors={errors}
                  />
                )}
                {step === 1 && (
                  <StepSkills
                    value={formData.skills}
                    onChange={(skills) => setFormData({ ...formData, skills })}
                  />
                )}
                {step === 2 && (
                  <StepProjects
                    projects={formData.projects}
                    onChange={(projects) =>
                      setFormData({ ...formData, projects })
                    }
                    errors={errors}
                    onRemoveWithUndo={handleRemoveProjectWithUndo}
                  />
                )}
                {step === 3 && (
                  <StepAchievements
                    achievements={formData.achievements}
                    onChange={(achievements) =>
                      setFormData({ ...formData, achievements })
                    }
                    errors={errors}
                    onRemoveWithUndo={handleRemoveAchievementWithUndo}
                  />
                )}
                {step === 4 && (
                  <StepContact
                    value={formData.contact}
                    onChange={(contact) =>
                      setFormData({ ...formData, contact })
                    }
                    errors={errors}
                  />
                )}
                {step === 5 && (
                  <StepStyle
                    templateId={templateId}
                    onTemplateChange={(id) => handleSelectTemplate(id)}
                    value={formData.style}
                    onChange={(style) => setFormData({ ...formData, style })}
                  />
                )}

                {/* Desktop inline step footer */}
                <div className="mt-8 hidden items-center justify-between gap-3 border-t border-hairline pt-4 lg:flex">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setErrors({});
                      setStep((step - 1) as WizardStepIndex);
                    }}
                    disabled={step === 0}
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Back</span>
                  </Button>

                  <Button variant="primary" onClick={handleNextStep}>
                    <span>{step === 5 ? "Generate README" : "Continue"}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Button>
                </div>
              </section>

              {/* Right Sticky Live Preview Pane */}
              <section
                aria-label="Live README preview"
                className={`lg:sticky lg:top-20 lg:h-[calc(100vh-104px)] ${
                  mobilePane === "editor" ? "hidden lg:block" : "block min-h-[75vh]"
                }`}
              >
                <PreviewPane
                  formData={formData}
                  templateId={templateId}
                  templateChangedPending={templateChangedPending}
                  markdown={markdown}
                  previousMarkdown={previousMarkdown}
                  status={status}
                  errorMessage={errorMessage}
                  activeTab={previewTab}
                  onTabChange={setPreviewTab}
                  onMarkdownChange={setMarkdown}
                  onGenerate={() => void handleGenerate()}
                  onStop={cancel}
                  onRefine={(instruction) => void refine(instruction)}
                  onRestructureToTemplate={() => void handleRestructureToTemplate()}
                  onPreviewTemplateBlueprint={handlePreviewTemplateBlueprint}
                  onCopy={() => void handleCopy()}
                  onDownload={handleDownload}
                  onLoadExample={handleLoadExample}
                />
              </section>
            </div>
          )}
        </main>

        {/* Mobile accessible bottom action bar */}
        {hydrated && mobilePane === "editor" && (
          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-hairline bg-surface px-4 py-3 shadow-card lg:hidden">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setErrors({});
                setStep((step - 1) as WizardStepIndex);
              }}
              disabled={step === 0}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Back</span>
            </Button>

            <span className="text-[12px] font-medium text-muted">
              Step {step + 1} / {STEP_META.length}
            </span>

            <Button variant="primary" size="sm" onClick={handleNextStep}>
              <span>{step === 5 ? "Generate" : "Continue"}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Button>
          </div>
        )}

        <SheetModal
          open={confirmResetOpen}
          onClose={() => setConfirmResetOpen(false)}
          title="Clear saved draft"
          description="This clears all profile fields currently saved in your browser."
        >
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              onClick={() => setConfirmResetOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmReset}>
              Clear draft
            </Button>
          </div>
        </SheetModal>
      </div>
    </MotionConfig>
  );
}
