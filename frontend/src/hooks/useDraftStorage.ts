"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReadmeFormData, WizardStepIndex } from "@/types/readme";
import { EMPTY_FORM_DATA, EXAMPLE_FORM_DATA } from "@/lib/example-data";

const DRAFT_KEY = "readmeforge-draft-v1";
const STEP_KEY = "readmeforge-step-v1";
const NAME_KEY = "readmeforge-project-name-v1";

export function useDraftStorage() {
  const [formData, setFormData] = useState<ReadmeFormData>(EMPTY_FORM_DATA);
  const [step, setStep] = useState<WizardStepIndex>(0);
  const [projectName, setProjectName] = useState("profile-readme");
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_KEY);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        setFormData({
          ...EMPTY_FORM_DATA,
          ...parsed,
          basics: {
            ...EMPTY_FORM_DATA.basics,
            ...(parsed.basics || {}),
            education: {
              ...EMPTY_FORM_DATA.basics.education,
              ...(parsed.basics?.education || {}),
            },
          },
          skills: { ...EMPTY_FORM_DATA.skills, ...(parsed.skills || {}) },
          contact: { ...EMPTY_FORM_DATA.contact, ...(parsed.contact || {}) },
          style: {
            ...EMPTY_FORM_DATA.style,
            ...(parsed.style || {}),
            options: {
              ...EMPTY_FORM_DATA.style.options,
              ...(parsed.style?.options || {}),
            },
          },
        });
      }

      const savedStep = localStorage.getItem(STEP_KEY);
      if (savedStep !== null) {
        const num = Number(savedStep);
        if (num >= 0 && num <= 5) {
          setStep(num as WizardStepIndex);
        }
      }

      const savedName = localStorage.getItem(NAME_KEY);
      if (savedName) {
        setProjectName(savedName);
      }
    } catch {
      // Ignore corrupted draft data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
      setLastSavedAt(Date.now());
    } catch {
      // Ignore quota errors
    }
  }, [formData, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STEP_KEY, String(step));
    } catch {
      // Ignore
    }
  }, [step, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(NAME_KEY, projectName);
      setLastSavedAt(Date.now());
    } catch {
      // Ignore
    }
  }, [projectName, hydrated]);

  const loadExampleData = useCallback(() => {
    setFormData(structuredClone(EXAMPLE_FORM_DATA));
    setProjectName("aaravmehta-readme");
  }, []);

  const restoreSnapshot = useCallback((snapshot: ReadmeFormData) => {
    setFormData(structuredClone(snapshot));
  }, []);

  const resetDraft = useCallback(() => {
    setFormData(structuredClone(EMPTY_FORM_DATA));
    setStep(0);
    setProjectName("profile-readme");
    try {
      localStorage.removeItem(DRAFT_KEY);
      localStorage.removeItem(STEP_KEY);
      localStorage.removeItem(NAME_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    formData,
    setFormData,
    step,
    setStep,
    projectName,
    setProjectName,
    lastSavedAt,
    hydrated,
    loadExampleData,
    restoreSnapshot,
    resetDraft,
  };
}
