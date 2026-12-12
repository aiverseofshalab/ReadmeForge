import dotenv from "dotenv";

dotenv.config();

const DEFAULT_DEV_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"];

/**
 * Parse comma-separated CORS origins from environment.
 * In production, only explicitly configured origins (e.g. Vercel domain) are allowed.
 */
function parseAllowedOrigins() {
  const raw = process.env.CORS_ORIGIN || "";
  const configured = raw
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (process.env.NODE_ENV === "production") {
    return configured;
  }

  return Array.from(new Set([...configured, ...DEFAULT_DEV_ORIGINS]));
}

export const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || "",
  claudeModel: process.env.CLAUDE_MODEL || "claude-sonnet-5-5",
  maxTokens: 4000,
  allowedOrigins: parseAllowedOrigins(),
};
