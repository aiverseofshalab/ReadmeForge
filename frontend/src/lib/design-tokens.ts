/**
 * Production B2B SaaS design tokens for ReadmeForge.
 * Light theme default (#FAFAF9 / #FFFFFF / #0F1115) with refined graphite dark mode (#0E0F11 / #16171A).
 * Single primary accent: deep indigo-blue (#2F5BEA).
 */

export const colors = {
  light: {
    canvas: "#FAFAF9",
    surface: "#FFFFFF",
    subtle: "#F4F3F0",
    input: "#FFFFFF",
    navGlass: "rgba(250, 250, 249, 0.88)",
    textPrimary: "#0F1115",
    textMuted: "#5B616B",
    textSubtle: "#7A808A",
    borderHairline: "#E7E5E1",
    accent: "#2F5BEA",
    accentInk: "#2F5BEA",
    success: "#16A34A",
    danger: "#DC2626",
    warning: "#D97706",
  },
  dark: {
    canvas: "#0E0F11",
    surface: "#16171A",
    subtle: "#1D1F23",
    input: "#16171A",
    navGlass: "rgba(14, 15, 17, 0.88)",
    textPrimary: "#F4F4F5",
    textMuted: "#9BA1AA",
    textSubtle: "#6C727D",
    borderHairline: "#26282E",
    accent: "#2F5BEA",
    accentInk: "#6689FA",
    success: "#22C55E",
    danger: "#EF4444",
    warning: "#F59E0B",
  },
} as const;

export const layout = {
  maxWidth: "1200px",
  gutter: "24px",
  sectionGapDesktop: "112px",
  columns: 12,
} as const;

export const radii = {
  control: "8px",
  card: "12px",
  panel: "16px",
  pill: "9999px",
} as const;

export const shadows = {
  hairlineLight: "0 1px 2px rgba(15, 17, 21, 0.04)",
  hairlineDark: "0 1px 2px rgba(0, 0, 0, 0.25)",
  windowLight: "0 8px 28px rgba(15, 17, 21, 0.06), 0 1px 3px rgba(15, 17, 21, 0.04)",
  windowDark: "0 12px 32px rgba(0, 0, 0, 0.42), 0 1px 3px rgba(0, 0, 0, 0.3)",
} as const;

export const motionConfig = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  durationFast: 0.15,
  durationStandard: 0.22,
  springPanel: {
    type: "spring" as const,
    stiffness: 380,
    damping: 32,
    mass: 0.85,
  },
  springList: {
    type: "spring" as const,
    stiffness: 420,
    damping: 34,
  },
} as const;
