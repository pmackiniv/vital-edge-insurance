"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import Link from "next/link";
import { site } from "@/lib/site";
import { PLANENROLL, SUNFIRE_PLAN_NOTE, externalLinkProps } from "@/lib/externalLinks";

const chatTransport = new DefaultChatTransport({ api: "/api/chat" });

type AIChatPanelProps = {
  onPatrickHandoffNeeded?: (question?: string) => void;
  displayMode?: "page" | "widget";
  seedQuestion?: string;
  onClose?: () => void;
};

const SUGGESTIONS = [
  "What is Medicare Part B?",
  "I'm turning 65 — when do I enroll?",
  "What does ancillary coverage cover?",
  "How does Extra Help work?",
];

function isChatUnavailableError(message: string | undefined): boolean {
  if (!message) return false;
  if (message.includes("CHAT_UNAVAILABLE")) return true;
  if (message.includes("OPENAI_API_KEY")) return true;
  if (message.includes("503")) return true;

  try {
    const parsed = JSON.parse(message) as { error?: string };
    return parsed.error === "CHAT_UNAVAILABLE";
  } catch {
    return false;
  }
}

function needsPatrickHandoff(message: string): boolean {
  const normalized = message.toLowerCase();
  const hasMedicareContext =
    /\b(cms|medicare|medicare advantage|part d|medigap|medicare supplement|d-snp|c-snp|dsnp|csnp|snp|special needs|dual eligible)\b/.test(normalized);
  const asksForPlanSpecificHelp =
    /\b(best|recommend|which|compare|carrier|choose|provider|doctor|network|drug|formulary|premium|cost|copay|benefit|available|availability|zip|county|eligib|qualif|enroll|diabetes|condition|medicaid)\b/.test(normalized);
  return hasMedicareContext && asksForPlanSpecificHelp;
}

function cleanInlineText(text: string) {
  return text
    .replace(/\*\*/g, "")
    .replace(/^#{1,6}\s*/, "")
    .trim();
}

function parseBullet(line: string) {
  const match = line.match(/^((?:[-*])|(?:\d+[.)]))\s+(.+)$/);
  return match ? cleanInlineText(match[2]) : null;
}

function looksLikeHeading(line: string) {
  const cleaned = cleanInlineText(line).replace(/:$/, "");
  return cleaned.length > 0 && cleaned.length <= 56 && !/[.!?]$/.test(cleaned);
}

function FormattedMessageText({ text }: { text: string }) {
  const blocks = text
    .trim()
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  if (blocks.length === 0) return null;

  return (
    <div className="space-y-3">
      {blocks.map((block, blockIndex) => {
        const lines = block
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
        const bulletItems = lines.map(parseBullet);
        const allBullets = bulletItems.length > 0 && bulletItems.every(Boolean);
        const heading = lines.length > 1 && looksLikeHeading(lines[0]) ? cleanInlineText(lines[0]) : "";
        const bulletsAfterHeading = heading ? lines.slice(1).map(parseBullet) : [];

        if (allBullets) {
          return (
            <ul key={`${block}-${blockIndex}`} className="list-disc space-y-1.5 pl-5">
              {bulletItems.map((item, itemIndex) => (
                <li key={`${item}-${itemIndex}`}>{item}</li>
              ))}
            </ul>
          );
        }

        if (heading && bulletsAfterHeading.length > 0 && bulletsAfterHeading.every(Boolean)) {
          return (
            <div key={`${block}-${blockIndex}`} className="space-y-1.5">
              <p className="font-extrabold text-[var(--ve-teal)]">{heading}</p>
              <ul className="list-disc space-y-1.5 pl-5">
                {bulletsAfterHeading.map((item, itemIndex) => (
                  <li key={`${item}-${itemIndex}`}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        if (lines.length === 1 && looksLikeHeading(lines[0])) {
          return (
            <p key={`${block}-${blockIndex}`} className="font-extrabold text-[var(--ve-teal)]">
              {cleanInlineText(lines[0])}
            </p>
          );
        }

        return (
          <p key={`${block}-${blockIndex}`} className="whitespace-pre-line">
            {lines.map(cleanInlineText).join("\n")}
          </p>
        );
      })}
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex justify-start">
      <div
        className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-black/5 bg-white px-4 py-3 shadow-sm"
        role="status"
        aria-label="Vital Guide is typing"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
            style={{ animationDelay: `${i * 0.18}s`, animationDuration: "1s" }}
          />
        ))}
      </div>
    </div>
  );
}

export function AIChatPanel({ onPatrickHandoffNeeded, displayMode = "page", seedQuestion, onClose }: AIChatPanelProps = {}) {
  const [input, setInput] = useState("");
  const [handoffNotice, setHandoffNotice] = useState("");
  const [clientReady, setClientReady] = useState(false);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const seededRef = useRef(false);
  const { messages, sendMessage, status, error } = useChat({
    id: "vital-edge-ai-chat",
    transport: chatTransport,
  });

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setClientReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (!transcript) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    transcript.scrollTo({
      top: transcript.scrollHeight,
      behavior: reduceMotion || status === "streaming" ? "auto" : "smooth",
    });
  }, [messages, status]);

  const isDisabled = !clientReady || status === "streaming" || status === "submitted";
  const chatUnavailable = isChatUnavailableError(error?.message);
  const isWidget = displayMode === "widget";

  const submitText = (value: string) => {
    const text = value.trim();
    if (!text || isDisabled) return;
    setInput("");
    if (needsPatrickHandoff(text)) {
      onPatrickHandoffNeeded?.(text);
      setHandoffNotice(
        "This question needs licensed-agent follow-up after required disclosures and scope steps. Vital Guide is opening the callback form so a licensed agent can respond.",
      );
      return;
    }
    sendMessage({ text });
  };

  useEffect(() => {
    if (!seedQuestion || seededRef.current || !clientReady) return;
    seededRef.current = true;
    submitText(seedQuestion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedQuestion, clientReady]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitText(input);
  };

  const showError = Boolean(error) || status === "error";
  const busy = status === "streaming" || status === "submitted";

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex shrink-0 items-center gap-3 bg-[#075b54] px-4 py-3 text-white">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-sm font-extrabold tracking-wide ring-1 ring-white/40"
        >
          VG
        </span>
        <span className="min-w-0">
          <span className="block truncate text-base font-bold leading-5">Vital Guide</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
            Medicare education assistant
          </span>
        </span>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Vital Guide"
            className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full text-2xl leading-none text-white transition hover:bg-white/15"
          >
            ×
          </button>
        ) : (
          <a href={`tel:${site.phoneE164}`} className="ml-auto shrink-0 text-sm font-semibold text-white underline-offset-4 hover:underline">
            Call {site.phoneDisplay}
          </a>
        )}
      </div>

      {!isWidget ? (
        <p className="shrink-0 border-b border-black/5 bg-white px-4 py-2 text-xs leading-5 text-slate-600">
          General Medicare education and next steps. For plan-specific questions, provider or drug checks, or enrollment
          recommendations, book a call with a licensed agent after required disclosures and scope steps.
        </p>
      ) : null}

      {showError ? (
        <div className="shrink-0 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
          {chatUnavailable
            ? "Live AI answers are unavailable. The booking, plan finder, and guide links below are still available."
            : "Your message could not be completed. Please use the links below or call/text (352) 966-2757."}
        </div>
      ) : null}

      {handoffNotice ? (
        <div className="shrink-0 border-b border-[var(--ve-gold)]/35 bg-[var(--ve-gold)]/10 px-4 py-2.5 text-xs leading-5 text-slate-800">
          {handoffNotice}
        </div>
      ) : null}

      <div
        ref={transcriptRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-label="Vital Guide conversation"
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-[linear-gradient(180deg,#f7fbfa_0%,#eef7f7_100%)] p-4 [scrollbar-gutter:stable]"
      >
        {messages.length === 0 ? (
          <>
            <div className="flex justify-start">
              <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-black/5 bg-white px-4 py-3 text-[15px] leading-6 text-slate-900 shadow-sm sm:max-w-[85%]">
                <p className="font-bold text-[var(--ve-teal)]">Hi, I&rsquo;m Vital Guide.</p>
                <p className="mt-1">
                  Ask a general question about Medicare, Medigap, ancillary coverage, enrollment timing, or how to
                  prepare. For anything specific to your plans, doctors, or prescriptions, I&rsquo;ll point you to
                  a licensed agent.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pl-1 pt-1" aria-label="Suggested questions">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => submitText(suggestion)}
                  className="rounded-full border border-[#075b54]/40 bg-white px-3.5 py-2 text-sm font-medium text-[#075b54] shadow-sm transition hover:bg-[#075b54] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </>
        ) : (
          messages.map((m) => {
            const text = (m.parts ?? [])
              .filter((p): p is { type: "text"; text: string } => p.type === "text")
              .map((p) => p.text)
              .join("");
            if (m.role === "user") {
              return (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#075b54] px-4 py-2.5 text-[15px] leading-6 text-white shadow-sm">
                    <p className="whitespace-pre-wrap">{text}</p>
                  </div>
                </div>
              );
            }
            return (
              <div key={m.id} className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-black/5 bg-white px-4 py-3 text-[15px] leading-6 text-slate-900 shadow-sm sm:max-w-[85%]">
                  <FormattedMessageText text={text} />
                </div>
              </div>
            );
          })
        )}
        {busy ? <TypingDots /> : null}
      </div>

      <form onSubmit={handleSubmit} className="shrink-0 border-t border-black/10 bg-white px-3 pb-2.5 pt-3">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            name="message"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitText(input);
              }
            }}
            placeholder="Type your message…"
            rows={1}
            className="max-h-32 min-h-[2.75rem] w-full resize-none rounded-3xl border border-black/15 bg-white px-4 py-2.5 text-base leading-6 text-slate-900 placeholder:text-slate-500 focus:border-[#075b54] focus:outline-none focus:ring-2 focus:ring-[#075b54]/25"
            disabled={isDisabled}
            aria-busy={!clientReady}
            aria-label="Type your message"
          />
          <button
            type="submit"
            disabled={isDisabled || !input.trim()}
            aria-label="Send message"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#075b54] text-white shadow-sm transition hover:bg-[#0a6e66] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        </div>
        <p className="px-1.5 pt-1.5 text-[11px] leading-4 text-slate-500">
          Do not send SSN, Medicare ID, bank information, or sensitive identifiers.
        </p>
      </form>

      <nav aria-label="Chat next steps" className="flex shrink-0 flex-wrap items-center gap-2 bg-white px-3 pb-3 text-xs">
        <Link href="/schedule" className="btn btn-primary px-3 py-2">Book a call</Link>
        <a href={PLANENROLL} {...externalLinkProps()} className="btn btn-secondary px-3 py-2">Compare plans online</a>
        <Link href="/turning-65-medicare" className="btn btn-secondary px-3 py-2">Turning 65 guide</Link>
        <span className="basis-full text-[11px] leading-4 text-slate-500">{SUNFIRE_PLAN_NOTE}</span>
      </nav>
    </div>
  );
}
