import Anthropic from "@anthropic-ai/sdk";
import { env } from "../config/env.js";
import {
  README_SYSTEM_PROMPT,
  REFINE_SYSTEM_PROMPT,
  THEME_PALETTES,
} from "../../prompts/readmeSystemPrompt.js";

/**
 * Create an Anthropic client instance using the server-only API key.
 */
export function createAnthropicClient() {
  if (!env.anthropicApiKey) {
    const err = new Error("ANTHROPIC_API_KEY is not configured on the server.");
    err.statusCode = 503;
    throw err;
  }
  return new Anthropic({ apiKey: env.anthropicApiKey });
}

/**
 * Build the structured user message for README generation with explicit data fencing.
 */
export function buildGeneratePrompt(sanitizedData) {
  const selectedTheme = sanitizedData?.style?.theme || "Navy and Sky";
  const palette = THEME_PALETTES[selectedTheme] || THEME_PALETTES["Navy and Sky"];

  return [
    `Generate a GitHub profile README.md using ONLY the structured fields inside <user_data>.`,
    `Selected theme: "${selectedTheme}"`,
    `Theme palette specification: ${JSON.stringify(palette)}`,
    `<user_data>`,
    JSON.stringify(sanitizedData, null, 2),
    `</user_data>`,
  ].join("\n");
}

/**
 * Build the user message for README refinement with explicit data fencing.
 */
export function buildRefinePrompt(currentMarkdown, instruction) {
  return [
    `Update the README inside <current_markdown> according to <refine_instruction>.`,
    `<current_markdown>`,
    currentMarkdown,
    `</current_markdown>`,
    `<refine_instruction>`,
    instruction,
    `</refine_instruction>`,
  ].join("\n");
}

/**
 * Stream README generation chunks from Claude via callback.
 * @param {object} sanitizedData
 * @param {(chunk: string) => void} onChunk
 * @param {{ client?: Anthropic, signal?: AbortSignal }} [options]
 */
export async function streamGenerateReadme(sanitizedData, onChunk, options = {}) {
  const client = options.client || createAnthropicClient();
  const userMessage = buildGeneratePrompt(sanitizedData);

  const stream = client.messages.stream(
    {
      model: env.claudeModel,
      max_tokens: env.maxTokens,
      system: README_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    },
    options.signal ? { signal: options.signal } : undefined
  );

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta?.type === "text_delta" &&
      typeof event.delta.text === "string"
    ) {
      onChunk(event.delta.text);
    }
  }
}

/**
 * Stream README refinement chunks from Claude via callback.
 * @param {{ currentMarkdown: string, instruction: string }} payload
 * @param {(chunk: string) => void} onChunk
 * @param {{ client?: Anthropic, signal?: AbortSignal }} [options]
 */
export async function streamRefineReadme(payload, onChunk, options = {}) {
  const client = options.client || createAnthropicClient();
  const userMessage = buildRefinePrompt(payload.currentMarkdown, payload.instruction);

  const stream = client.messages.stream(
    {
      model: env.claudeModel,
      max_tokens: env.maxTokens,
      system: REFINE_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    },
    options.signal ? { signal: options.signal } : undefined
  );

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta?.type === "text_delta" &&
      typeof event.delta.text === "string"
    ) {
      onChunk(event.delta.text);
    }
  }
}
