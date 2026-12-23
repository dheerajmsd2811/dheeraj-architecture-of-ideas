"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { CoreAssistant } from "@/components/CoreAssistant";
import { PROFILE } from "@/data/profile";
import { Bot } from "lucide-react";

export function SubpageShell({ children }: { children: React.ReactNode }) {
  const [coreOpen, setCoreOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <div
        aria-hidden="true"
        className="blueprint-grid-overlay pointer-events-none fixed inset-0 z-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 15%, rgba(66, 133, 255, 0.10), transparent 60%)",
        }}
      />

      <TopBar onOpenCore={() => setCoreOpen(true)} />

      <main id="main-content" className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="relative z-10 border-t border-[#263244] bg-[#080B12]/90 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-[#8995A7]">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.shortLocation}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-[#F5F7FA]">
              Ecosystem Home
            </Link>
            <Link href="/about" className="hover:text-[#F5F7FA]">
              About
            </Link>
            <Link href="/portfolio" className="hover:text-[#F5F7FA]">
              Portfolio
            </Link>
            <Link href="/services" className="hover:text-[#F5F7FA]">
              Services
            </Link>
            <Link href="/blog" className="hover:text-[#F5F7FA]">
              Journal
            </Link>
            <Link href="/contact" className="hover:text-[#F5F7FA]">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      {!coreOpen && (
        <button
          type="button"
          onClick={() => setCoreOpen(true)}
          aria-label="Open CORE AI System Companion"
          className="arch-surface fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#F5F7FA] shadow-xl shadow-black/50 transition-all hover:border-[#54D9E8] hover:text-[#54D9E8] sm:right-6 sm:bottom-6"
        >
          <Bot className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
          <span className="font-mono-tech tracking-wider">ASK CORE</span>
        </button>
      )}

      <CoreAssistant open={coreOpen} onClose={() => setCoreOpen(false)} />
    </div>
  );
}
