import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Geist"',
          '"Inter Tight"',
          '"Inter"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
        mono: [
          '"Geist Mono"',
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-surface)",
        grouped: "var(--bg-subtle)",
        subtleBg: "var(--bg-subtle)",
        field: "var(--bg-surface)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        subtle: "var(--text-subtle)",
        hairline: "var(--border-hairline)",
        accent: "var(--accent-primary)",
        accentInk: "var(--accent-ink)",
        success: "var(--semantic-success)",
        danger: "var(--semantic-danger)",
        warning: "var(--semantic-warning)",
      },
      borderRadius: {
        control: "8px",
        card: "12px",
        input: "8px",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        window: "var(--shadow-window)",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
