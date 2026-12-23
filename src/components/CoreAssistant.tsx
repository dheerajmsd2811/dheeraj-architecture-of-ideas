"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, X, Sparkles, Info } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  providerLabel?: string;
}

interface CoreAssistantProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  "What WordPress & Shopify projects has Dheeraj built?",
  "Summarize his 5+ years of work experience.",
  "What is his education and skill stack?",
  "How can I contact or hire Dheeraj?",
];

export function CoreAssistant({ open, onClose }: CoreAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "core-init",
      role: "assistant",
      content:
        "CORE online. Ask me anything about Dheeraj Kumar's background, WordPress/Shopify skills, 12 featured projects, career experience, education, or availability.",
      providerLabel: "System Companion Ready",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeProvider, setActiveProvider] = useState(
    "Connects to server LLM if configured, else Verified Knowledge & FAQ Fallback"
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages
            .filter((m) => m.id !== "core-init")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        providerLabel?: string;
        error?: string;
      };

      if (data.providerLabel) {
        setActiveProvider(data.providerLabel);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ||
            data.error ||
            "Unable to reach CORE right now. Email dheerajmsd2404@gmail.com directly.",
          providerLabel: data.providerLabel,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            "Connection interrupted. You can still reach Dheeraj directly at dheerajmsd2404@gmail.com or +91 8074 887 687.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label="CORE — Portfolio System Companion"
      className="arch-surface fixed right-4 bottom-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/75 sm:right-6 sm:bottom-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#263244] bg-[#0B1220]/95 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#54D9E8]/40 bg-[#080B12]">
            <Bot className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wider text-[#F5F7FA]">
                CORE
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#54D9E8]" aria-hidden="true" />
            </div>
            <p className="font-mono-tech text-[10px] tracking-wider text-[#8995A7] uppercase">
              SYSTEM COMPANION
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close CORE assistant"
          className="rounded-lg border border-[#263244] p-1.5 text-[#8995A7] transition-colors hover:border-[#54D9E8] hover:text-[#F5F7FA]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Honest Mode / Provider Indicator */}
      <div className="flex items-center gap-2 border-b border-[#263244]/70 bg-[#080B12]/90 px-4 py-2 text-[11px] text-[#8995A7]">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#4285FF]" aria-hidden="true" />
        <span className="truncate font-mono-tech text-[10px]">{activeProvider}</span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#4285FF] text-[#F5F7FA]"
                  : "border border-[#263244] bg-[#0B1220]/90 text-[#F5F7FA]"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#54D9E8]">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
            <span className="font-mono-tech text-[11px]">Querying verified ecosystem...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      {messages.length <= 2 && (
        <div className="flex flex-wrap gap-1.5 border-t border-[#263244]/60 bg-[#080B12]/70 px-4 py-2.5">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void sendPrompt(prompt)}
              className="rounded-full border border-[#263244] bg-[#0B1220] px-2.5 py-1 text-[11px] text-[#8995A7] transition-colors hover:border-[#54D9E8]/60 hover:text-[#F5F7FA]"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendPrompt(input);
        }}
        className="flex items-center gap-2 border-t border-[#263244] bg-[#0B1220] p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, skills, experience..."
          aria-label="Ask CORE a question"
          className="flex-1 rounded-full border border-[#263244] bg-[#080B12] px-4 py-2 text-xs text-[#F5F7FA] placeholder:text-[#8995A7]/70 focus:border-[#54D9E8] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message to CORE"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4285FF] text-[#F5F7FA] transition-colors hover:bg-[#54D9E8] hover:text-[#080B12] disabled:opacity-45"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
