"use client";

import { PROFILE } from "@/data/profile";
import { ArrowDown, ArrowRight } from "lucide-react";

interface ChapterSignalProps {
  onNavigate: (chapterId: string) => void;
}

export function ChapterSignal({ onNavigate }: ChapterSignalProps) {
  return (
    <section
      id="signal"
      data-chapter="signal"
      aria-labelledby="signal-heading"
      className="relative flex min-h-[96vh] flex-col justify-between px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        {/* Minimal signal origin marker */}
        <div className="mb-10 flex items-center gap-3">
          <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden="true">
            <span className="animate-signal-pulse absolute inline-flex h-full w-full rounded-full bg-[#54D9E8]/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#54D9E8]" />
          </span>
          <span className="font-mono-tech text-xs tracking-[0.22em] text-[#54D9E8] uppercase">
            01 // THE SIGNAL — AN IDEA BEGINS
          </span>
        </div>

        {/* Identity block */}
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-display text-sm font-bold tracking-[0.24em] text-[#F5F7FA] uppercase">
            {PROFILE.brandName}
          </span>
          <span className="h-px w-8 bg-[#263244]" aria-hidden="true" />
          <span className="font-mono-tech text-xs tracking-[0.18em] text-[#8995A7] uppercase">
            {PROFILE.ecosystemLabel}
          </span>
        </div>

        {/* Main display headline */}
        <h1
          id="signal-heading"
          className="font-display max-w-5xl text-[clamp(2.4rem,6.2vw,5.4rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[#F5F7FA]"
        >
          {PROFILE.openingHeadline}
        </h1>

        {/* Supporting copy */}
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#8995A7] sm:text-xl">
          {PROFILE.openingSupport}
        </p>

        {/* Professional identity line */}
        <div className="mt-8 border-l-2 border-[#4285FF] pl-4">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#F5F7FA] sm:text-sm">
            {PROFILE.openingIdentity}
          </p>
          <p className="mt-1 text-xs text-[#8995A7]">
            {PROFILE.role} · {PROFILE.yearsExperience} · {PROFILE.websitesLive} Live Websites ·{" "}
            {PROFILE.shortLocation}
          </p>
        </div>

        {/* Primary actions */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate("build")}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#4285FF] px-6 py-3.5 text-sm font-medium tracking-wide text-[#F5F7FA] transition-all hover:bg-[#54D9E8] hover:text-[#080B12]"
          >
            <span>EXPLORE MY WORK</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("next-build")}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#263244] bg-[#0B1220]/75 px-6 py-3.5 text-sm font-medium tracking-wide text-[#F5F7FA] transition-all hover:border-[#54D9E8]/60 hover:text-[#54D9E8]"
          >
            <span>LET&apos;S BUILD SOMETHING</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Bottom coordinate & scroll indicator */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#263244]/70 pt-6">
        <div className="font-mono-tech flex items-center gap-6 text-[11px] tracking-[0.14em] text-[#8995A7]">
          <span>{PROFILE.coordinates}</span>
          <span className="hidden sm:inline">INDIA · AUSTRALIA · UAE</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("blueprint")}
          className="font-mono-tech inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#8995A7] uppercase transition-colors hover:text-[#54D9E8]"
        >
          <span>SCROLL TO EVOLVE SYSTEM</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
