"use client";

import { useCallback, useEffect, useState } from "react";

export type ThemePreference = "light" | "dark";

const STORAGE_KEY = "readmeforge-theme";

function applyTheme(preference: ThemePreference) {
  if (typeof window === "undefined") return;
  document.documentElement.classList.toggle("dark", preference === "dark");
}

/**
 * Theme hook with light mode strictly as default even if the OS prefers dark mode.
 */
export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const initial: ThemePreference = saved === "dark" ? "dark" : "light";
      setPreference(initial);
      applyTheme(initial);
    } catch {
      applyTheme("light");
    }
  }, []);

  const updateTheme = useCallback((next: ThemePreference) => {
    setPreference(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    applyTheme(next);
  }, []);

  const toggleLightDark = useCallback(() => {
    updateTheme(preference === "dark" ? "light" : "dark");
  }, [preference, updateTheme]);

  return {
    preference,
    resolvedDark: preference === "dark",
    updateTheme,
    toggleLightDark,
  };
}
