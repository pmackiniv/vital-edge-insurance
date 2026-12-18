"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AIChatPanel } from "@/components/AIChatPanel";

const TOPIC_SEEDS: Record<string, string | undefined> = {
  start: undefined,
  turning: "I'm turning 65 soon. When do I need to sign up for Medicare?",
  working: "I still have coverage through work. How does that work with Medicare?",
  review: "How do I compare my Medicare options?",
  client: "I'm already a Vital Edge client. How do I get help with my plan?",
  dental: "What dental, vision, and hearing coverage options exist alongside Medicare?",
  basics: "Can you explain the Medicare basics, Parts A and B?",
};

function ChatIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4a8.5 8.5 0 1 1 15-4.5Z"/><path d="M8 11.5h.01m4 0h.01m4 0h.01" strokeWidth="2.5"/></svg>;
}

export function ChatWidget() {
  const pathname = usePathname();
  const [topic, setTopic] = useState<string>("start");
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLButtonElement>(null);

  function show(button: HTMLButtonElement, initial?: string) {
    if (!dialog.current || dialog.current.open) return;
    if (initial) setTopic(initial);
    origin.current = button;
    setHasOpened(true);
    dialog.current.showModal();
    setOpen(true);
  }

  useEffect(() => {
    function openFromHome(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>(".ve-home button[data-topic]");
      const name = button?.dataset.topic;
      if (button && name && Object.hasOwn(TOPIC_SEEDS, name)) show(button, name);
    }
    document.addEventListener("click", openFromHome);
    return () => document.removeEventListener("click", openFromHome);
  }, []);

  if (pathname === "/chat") return null;
  return (
    <>
      <button className="chat-widget-root vg-launch" type="button" aria-label="Open Vital Guide"
        aria-haspopup="dialog" aria-controls="vg-dialog" aria-expanded={open}
        onClick={(e) => show(e.currentTarget)}>
        <ChatIcon /> <span>Vital Guide</span>
      </button>
      <dialog id="vg-dialog" className="vg-dialog" aria-label="Vital Guide chat" ref={dialog}
        onClose={() => { setOpen(false); origin.current?.focus(); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const r = event.currentTarget.getBoundingClientRect();
          if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) event.currentTarget.close();
        }}>
        {hasOpened && (
          <AIChatPanel
            key={topic}
            displayMode="widget"
            seedQuestion={TOPIC_SEEDS[topic]}
            onClose={() => dialog.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}
