export const DEFAULT_OPENAI_MODEL = "gpt-5.5";
export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

export type ChatProvider = "gemini" | "openai";

export function getChatModelId() {
  return process.env.OPENAI_MODEL?.trim() || DEFAULT_OPENAI_MODEL;
}

export function getGeminiModelId() {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
}

export function getGeminiApiKey() {
  return process.env.GEMINI_API_KEY?.trim() || "";
}

/**
 * Provider order for the Vital Guide (Patrick's direction, Dec 21, 2026):
 * Gemini is the primary provider so the site does not depend on OpenAI
 * credits. OpenAI is only a fallback when no Gemini key is configured.
 * Returns null when neither key exists; the chat route then serves its
 * local guidance and fallback responses, so the site never depends on
 * the Guide being live.
 */
export function getActiveChatProvider(): ChatProvider | null {
  if (getGeminiApiKey()) return "gemini";
  if (process.env.OPENAI_API_KEY?.trim()) return "openai";
  return null;
}
