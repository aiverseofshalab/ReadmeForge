"use client";

import { useCallback, useEffect, useState } from "react";

export type ThemePreference = "system" | "light" | "dark";

const STORAGE_KEY = "readmeforge-theme";

function applyTheme(preference: ThemePreference) {
  if (typeof window === "undefined") return;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const shouldUseDark =
    preference === "dark" || (preference === "system" && prefersDark);

  document.documentElement.classList.toggle("dark", shouldUseDark);
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>("system");
  const [resolvedDark, setResolvedDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial: ThemePreference =
      saved === "light" || saved === "dark" || saved === "system" ? saved : "system";
    setPreference(initial);
    applyTheme(initial);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const syncResolved = () => {
      const dark = initial === "dark" || (initial === "system" && mq.matches);
      setResolvedDark(dark);
    };
    syncResolved();

    const handleChange = () => {
      const current = (localStorage.getItem(STORAGE_KEY) as ThemePreference) || "system";
      if (current === "system") {
        applyTheme("system");
        setResolvedDark(mq.matches);
      }
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const updateTheme = useCallback((next: ThemePreference) => {
    setPreference(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setResolvedDark(next === "dark" || (next === "system" && prefersDark));
  }, []);

  const toggleLightDark = useCallback(() => {
    updateTheme(resolvedDark ? "light" : "dark");
  }, [resolvedDark, updateTheme]);

  return { preference, resolvedDark, updateTheme, toggleLightDark };
}
