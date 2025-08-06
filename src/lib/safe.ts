import escapeHtml from "escape-html";

/**
 * Safely render user-submitted input to avoid XSS attacks.
 */
export function safe(text?: string | null): string {
  if (!text) return "";
  return escapeHtml(text);
}
