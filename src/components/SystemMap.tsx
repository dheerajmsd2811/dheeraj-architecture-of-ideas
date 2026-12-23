"use client";

import { useState } from "react";
import { CHAPTERS } from "@/data/chapters";
import { Compass, X } from "lucide-react";

interface SystemMapProps {
  activeChapterId: string;
  scrollProgress: number;
  onNavigate: (chapterId: string) => void;
}

/**
 * The System Map — persistent architectural navigation rail (desktop)
 * and compact expandable chapter drawer (mobile/tablet).
 * Supports click, keyboard arrow navigation, URL hash sync, and screen readers.
 */
export function SystemMap({
  activeChapterId,
  scrollProgress,
  onNavigate,
}: SystemMapProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = CHAPTERS[activeIdx] ?? CHAPTERS[0];
  const progressPct = Math.round(scrollProgress * 100);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = CHAPTERS[(idx + 1) % CHAPTERS.length];
      onNavigate(next.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = CHAPTERS[(idx - 1 + CHAPTERS.length) % CHAPTERS.length];
      onNavigate(prev.id);
    }
  };

  return (
    <>
      {/* Desktop Persistent Vertical System Map */}
      <nav
        aria-label="System Map — Chapter Navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col items-end gap-2"
      >
        <div className="arch-surface rounded-xl px-3 py-3.5 shadow-2xl shadow-black/40">
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#263244] pb-2">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8995A7] uppercase">
              SYSTEM MAP
            </span>
            <span className="font-mono-tech text-[11px] font-medium text-[#54D9E8] tabular-nums">
              {String(progressPct).padStart(2, "0")}%
            </span>
          </div>

          <ul className="relative flex flex-col gap-1">
            {/* Vertical progress guide */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[7px] top-2 bottom-2 w-px bg-[#263244]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[7px] top-2 w-px bg-gradient-to-b from-[#4285FF] to-[#54D9E8] transition-all duration-300"
              style={{ height: `calc(${Math.max(4, progressPct)}% - 16px)` }}
            />

            {CHAPTERS.map((chapter, idx) => {
              const isActive = chapter.id === activeChapterId;
              const isPassed = idx < activeIdx;

              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(chapter.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex w-full items-center justify-end gap-2.5 rounded-md py-1 pl-2 pr-0.5 text-right transition-colors ${
                      isActive
                        ? "text-[#F5F7FA]"
                        : "text-[#8995A7] hover:text-[#F5F7FA]"
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[11px] tracking-wider transition-all ${
                        isActive
                          ? "opacity-100 text-[#54D9E8] font-medium"
                          : "opacity-70 group-hover:opacity-100"
                      }`}
                    >
                      {chapter.number} · {chapter.slug}
                    </span>

                    <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center">
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-2.5 w-2.5 bg-[#54D9E8] ring-4 ring-[#54D9E8]/20"
                            : isPassed
                            ? "h-1.5 w-1.5 bg-[#4285FF]"
                            : "h-1.5 w-1.5 bg-[#263244] group-hover:bg-[#8995A7]"
                        }`}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile / Tablet Compact System Map Trigger */}
      <div className="fixed bottom-4 left-4 z-40 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-label="Open System Map navigation"
          className="arch-surface flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs shadow-xl shadow-black/50"
        >
          <Compass className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
          <span className="font-mono-tech text-[#54D9E8]">{activeChapter.number}</span>
          <span className="font-medium text-[#F5F7FA]">{activeChapter.slug}</span>
          <span className="font-mono-tech text-[11px] text-[#8995A7] tabular-nums">
            {progressPct}%
          </span>
        </button>
      </div>

      {/* Mobile System Map Sheet */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="System Map Chapters"
          className="fixed inset-0 z-50 flex items-end bg-[#080B12]/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl border-t border-[#263244] bg-[#0B1220] p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#263244] pb-3">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#54D9E8] uppercase">
                  SYSTEM MAP // {progressPct}%
                </p>
                <p className="text-sm text-[#8995A7]">Select a chapter in the ecosystem</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close System Map"
                className="rounded-lg border border-[#263244] p-2 text-[#8995A7] hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapterId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      onNavigate(chapter.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? "border-[#54D9E8]/50 bg-[#151C29] text-[#F5F7FA]"
                        : "border-[#263244]/70 bg-[#080B12]/60 text-[#8995A7] hover:border-[#4285FF]/40 hover:text-[#F5F7FA]"
                    }`}
                  >
                    <div>
                      <span className="font-mono-tech mr-2 text-xs text-[#54D9E8]">
                        {chapter.number}
                      </span>
                      <span className="text-sm font-medium">{chapter.label}</span>
                    </div>
                    <span className="font-mono-tech text-[11px] opacity-70">
                      {chapter.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
