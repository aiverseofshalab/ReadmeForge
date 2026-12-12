"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, FileText, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SheetModal } from "@/components/ui/SheetModal";
import { StepBasics } from "@/components/wizard/StepBasics";
import { StepSkills } from "@/components/wizard/StepSkills";
import { StepProjects } from "@/components/wizard/StepProjects";
import { StepAchievements } from "@/components/wizard/StepAchievements";
import { StepContact } from "@/components/wizard/StepContact";
import { StepStyle } from "@/components/wizard/StepStyle";
import { ReadmeStudio } from "@/components/studio/ReadmeStudio";
import { ToastPill } from "@/components/ui/ToastPill";
import { useDraftStorage } from "@/hooks/useDraftStorage";
import { useReadmeStream } from "@/hooks/useReadmeStream";
import { useToast } from "@/hooks/useToast";
import { springs } from "@/lib/design-tokens";
import type { ReadmeFormData, WizardStepIndex } from "@/types/readme";

const STEP_META: { title: string; subtitle: string }[] = [
  {
    title: "Basics",
    subtitle: "Your name, GitHub handle, and target role.",
  },
  {
    title: "Skills",
    subtitle: "Pick the languages and tools you actively work with.",
  },
  {
    title: "Projects",
    subtitle: "Add repositories or builds you want recruiters to see first.",
  },
  {
    title: "Achievements",
    subtitle: "Include hackathons, certifications, or notable awards.",
  },
  {
    title: "Contact",
    subtitle: "Links where people can read more or reach out.",
  },
  {
    title: "Style",
    subtitle: "Choose a visual palette, writing tone, and profile widgets.",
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
        "Use only letters, numbers, and single hyphens between characters.";
    }
    if (!data.basics.jobTitle.trim()) {
      errors.jobTitle = "Please enter your desired job title.";
    }
  }

  if (stepIndex === 2) {
    data.projects.forEach((proj, idx) => {
      if (!proj.name.trim()) {
        errors[`projects.${idx}.name`] = "Please enter a project name.";
      }
      if (!proj.description.trim()) {
        errors[`projects.${idx}.description`] =
          "Please add a brief project description.";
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
        errors[`achievements.${idx}.title`] =
          "Please enter a title for this achievement.";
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

export function WizardShell() {
  const {
    formData,
    setFormData,
    step,
    setStep,
    hydrated,
    loadExampleData,
    resetDraft,
  } = useDraftStorage();

  const { markdown, status, errorMessage, generate, refine, resetResult } =
    useReadmeStream();
  const { toast, showToast, dismissToast } = useToast();

  const [viewMode, setViewMode] = useState<"wizard" | "studio">("wizard");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [direction, setDirection] = useState<1 | -1>(1);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleNext = useCallback(async () => {
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      showToast("Please check the highlighted fields before continuing.", "error");
      return;
    }

    setErrors({});

    if (step < 5) {
      setDirection(1);
      setStep((step + 1) as WizardStepIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setViewMode("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
    await generate(formData);
  }, [formData, generate, setStep, showToast, step]);

  const handleBack = useCallback(() => {
    if (step === 0) return;
    setErrors({});
    setDirection(-1);
    setStep((step - 1) as WizardStepIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setStep, step]);

  const handleUseExample = () => {
    loadExampleData();
    setErrors({});
    showToast("Loaded example profile data", "success");
  };

  const handleConfirmReset = () => {
    resetDraft();
    resetResult();
    setErrors({});
    setViewMode("wizard");
    setConfirmResetOpen(false);
    showToast("Cleared saved draft", "default");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key !== "Enter") return;
    const target = e.target as HTMLElement;
    if (
      target.tagName === "TEXTAREA" ||
      target.tagName === "BUTTON" ||
      target.getAttribute("role") === "radio"
    ) {
      return;
    }
    e.preventDefault();
    void handleNext();
  };

  const progressPercent = ((step + 1) / STEP_META.length) * 100;
  const activeStepMeta = STEP_META[step];

  return (
    <MotionConfig reducedMotion="user">
      <ToastPill toast={toast} onDismiss={dismissToast} />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {!hydrated ? (
          <div className="space-y-4">
            <div className="h-8 w-44 animate-pulse rounded-lg bg-field" />
            <div className="h-64 w-full animate-pulse rounded-card bg-elevated border border-hairline" />
          </div>
        ) : viewMode === "studio" ? (
          <ReadmeStudio
            markdown={markdown}
            status={status}
            errorMessage={errorMessage}
            onBackToForm={() => setViewMode("wizard")}
            onRegenerate={() => void generate(formData)}
            onRefine={(instruction) => void refine(instruction)}
            onNotify={showToast}
          />
        ) : (
          <form onSubmit={(e) => e.preventDefault()} onKeyDown={handleKeyDown}>
            {/* Top actions & step progress */}
            <div className="mb-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13px] font-medium text-muted">
                  <span>
                    Step {step + 1} of {STEP_META.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={handleUseExample}
                    className="!min-h-[38px] !px-3 !text-[13px]"
                  >
                    <FileText className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span>Use example data</span>
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setConfirmResetOpen(true)}
                    className="!min-h-[38px] !px-3 !text-[13px] text-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Reset</span>
                  </Button>
                </div>
              </div>

              {/* Thin progress indicator */}
              <div
                className="h-1 w-full overflow-hidden rounded-full bg-field"
                role="progressbar"
                aria-valuenow={step + 1}
                aria-valuemin={1}
                aria-valuemax={STEP_META.length}
                aria-label="Form progress"
              >
                <motion.div
                  className="h-full rounded-full bg-accent"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={springs.snappy}
                />
              </div>

              {/* Step navigation pills */}
              <nav aria-label="Wizard steps" className="hidden gap-1.5 sm:flex">
                {STEP_META.map((item, idx) => {
                  const isCurrent = idx === step;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setDirection(idx > step ? 1 : -1);
                        setStep(idx as WizardStepIndex);
                      }}
                      className={`min-h-[34px] rounded-full px-3 py-1 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isCurrent
                          ? "bg-elevated text-ink shadow-sm border border-hairline"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {idx + 1}. {item.title}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Large step title */}
            <div className="mb-6">
              <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-ink sm:text-[34px]">
                {activeStepMeta.title}
              </h1>
              <p className="mt-1 text-[15px] text-muted sm:text-[16px]">
                {activeStepMeta.subtitle}
              </p>
            </div>

            {/* Active step fields */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -18 }}
                transition={springs.snappy}
              >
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
                  />
                )}
                {step === 3 && (
                  <StepAchievements
                    achievements={formData.achievements}
                    onChange={(achievements) =>
                      setFormData({ ...formData, achievements })
                    }
                    errors={errors}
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
                    value={formData.style}
                    onChange={(style) => setFormData({ ...formData, style })}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Back / Continue controls */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-hairline pt-6">
              <Button
                variant="secondary"
                size="lg"
                onClick={handleBack}
                disabled={step === 0}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Back</span>
              </Button>

              <div className="flex items-center gap-3">
                <span className="hidden text-[13px] text-subtle sm:inline">
                  Press Enter to continue
                </span>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => void handleNext()}
                >
                  <span>{step === 5 ? "Generate README" : "Continue"}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </form>
        )}
      </main>

      <SheetModal
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Clear saved draft"
        description="This removes all fields currently stored in your browser for ReadmeForge."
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
    </MotionConfig>
  );
}
