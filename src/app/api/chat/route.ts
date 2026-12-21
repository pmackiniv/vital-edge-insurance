import { createUIMessageStream, createUIMessageStreamResponse, generateText, type ModelMessage } from "ai";
import { openai } from "@ai-sdk/openai";
import { buildChatSystemPrompt } from "@/lib/chatSystemPrompt";
import { normalizeChatMessages } from "@/lib/chatMessages";
import { getActiveChatProvider, getChatModelId, getGeminiApiKey, getGeminiModelId } from "@/lib/chatModelConfig";
import { CHAT_FALLBACK_RESPONSE, getChatSiteGuideResponse } from "@/lib/chatSiteGuide";
import { classifyChatProviderError, ensureChatProviderAvailable, markChatProviderUnavailable } from "@/lib/chatProviderGuard";

export const maxDuration = 30;

function chatResponse(text: string) {
  const stream = createUIMessageStream({
    execute({ writer }) {
      const id = crypto.randomUUID();
      writer.write({ type: "text-start", id });
      writer.write({ type: "text-delta", id, delta: text });
      writer.write({ type: "text-end", id });
    },
  });
  return createUIMessageStreamResponse({ stream });
}

type GeminiContent = { role: "user" | "model"; parts: { text: string }[] };

function toGeminiContents(messages: ModelMessage[]): GeminiContent[] {
  const contents: GeminiContent[] = [];
  for (const message of messages) {
    if (message.role !== "user" && message.role !== "assistant") continue;
    const text =
      typeof message.content === "string"
        ? message.content
        : message.content
            .filter((part): part is { type: "text"; text: string } => part.type === "text")
            .map((part) => part.text)
            .join("\n");
    if (!text.trim()) continue;
    contents.push({ role: message.role === "assistant" ? "model" : "user", parts: [{ text }] });
  }
  return contents;
}

/**
 * Gemini is the primary Vital Guide provider (Dec 21, 2026) so the site does
 * not depend on OpenAI credits. Called directly over REST so no extra SDK
 * dependency is needed. Throws on any provider failure; the caller converts
 * that into the standard fallback response.
 */
async function generateWithGemini(system: string, messages: ModelMessage[], signal: AbortSignal): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(getGeminiModelId())}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": getGeminiApiKey(),
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: system }] },
        contents: toGeminiContents(messages),
        generationConfig: { maxOutputTokens: 800, temperature: 0.3 },
      }),
      signal: AbortSignal.any([signal, AbortSignal.timeout(20_000)]),
    },
  );
  if (!response.ok) {
    // Include only the provider's own error text (never the key or the
    // conversation) so the shared classifier can bucket billing/auth failures.
    const detail = (await response.text().catch(() => "")).slice(0, 500);
    throw new Error(`Gemini request failed with status ${response.status}: ${detail}`);
  }
  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
  return text.trim();
}

export async function POST(req: Request) {
  const requestId = crypto.randomUUID();
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid chat message payload.", requestId }, { status: 400 });
  }
  const messages = await normalizeChatMessages(body?.messages);
  if (messages.length === 0) {
    return Response.json({ error: "Invalid chat message payload.", requestId }, { status: 400 });
  }

  const localResponse = getChatSiteGuideResponse(messages);
  if (localResponse) return chatResponse(localResponse);
  const provider = getActiveChatProvider();
  if (!provider || !ensureChatProviderAvailable().ok) {
    return chatResponse(CHAT_FALLBACK_RESPONSE);
  }

  try {
    // Buffer the answer so a provider failure returns useful guidance through
    // the same chat protocol instead of leaving a failed or partial stream.
    const system = buildChatSystemPrompt();
    const text =
      provider === "gemini"
        ? await generateWithGemini(system, messages, req.signal)
        : (
            await generateText({
              model: openai(getChatModelId()),
              system,
              messages,
              maxOutputTokens: 800,
              temperature: 0.3,
              maxRetries: 0,
              abortSignal: AbortSignal.any([req.signal, AbortSignal.timeout(20_000)]),
            })
          ).text;
    return chatResponse(text || CHAT_FALLBACK_RESPONSE);
  } catch (error) {
    const reason = classifyChatProviderError(error);
    if (reason) markChatProviderUnavailable(reason);
    // Do not log conversations or raw errors, which may contain input.
    console.warn("chat_provider_unavailable", { request_id: requestId, reason: reason || "UPSTREAM" });
    return chatResponse(CHAT_FALLBACK_RESPONSE);
  }
}
