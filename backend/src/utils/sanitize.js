/**
 * Input sanitization helpers to strip unsafe control characters and neutralize
 * prompt-injection XML boundary tags before passing user data to Claude.
 */

const CONTROL_CHAR_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Sanitize a single string: remove control chars, neutralize boundary tags, trim.
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizeString(value) {
  if (typeof value !== "string") return "";

  return value
    .replace(CONTROL_CHAR_REGEX, "")
    .replace(/<\/?(user_data|current_markdown|refine_instruction|system|instructions?)>/gi, (match) =>
      match.replace(/</g, "[").replace(/>/g, "]")
    )
    .trim();
}

/**
 * Recursively sanitize arrays and plain objects.
 * @template T
 * @param {T} input
 * @returns {T}
 */
export function sanitizePayload(input) {
  if (typeof input === "string") {
    return sanitizeString(input);
  }
  if (Array.isArray(input)) {
    return input.map((item) => sanitizePayload(item));
  }
  if (input && typeof input === "object") {
    const clean = {};
    for (const [key, val] of Object.entries(input)) {
      clean[key] = sanitizePayload(val);
    }
    return clean;
  }
  return input;
}
