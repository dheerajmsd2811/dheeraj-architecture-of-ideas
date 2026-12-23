"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/data/journey";
import { Quote, Radio } from "lucide-react";

export function ChapterLiveSystem() {
  const [activeId, setActiveId] = useState<string>(TESTIMONIALS[0].id);
  const active = TESTIMONIALS.find((t) => t.id === activeId) ?? TESTIMONIALS[0];

  return (
    <section
      id="live-system"
      data-chapter="live-system"
      aria-labelledby="live-system-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              07 // THE LIVE SYSTEM
            </span>
            <span className="text-xs text-[#8995A7]">
              Proof of Work &amp; Collaborator Recognition
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8995A7]">
            VERIFIED ENDORSEMENTS
          </span>
        </div>

        <div className="mb-12 max-w-3xl">
          <h2
            id="live-system-heading"
            className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
          >
            What clients and engineering colleagues say.
          </h2>
        </div>

        {/* Live System Map + Active Quote */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Node List & Connection Map */}
          <div className="arch-surface flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#54D9E8]">
                <Radio className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono-tech text-xs tracking-[0.16em] uppercase">
                  Collaborator Network
                </span>
              </div>

              <div className="space-y-3">
                {TESTIMONIALS.map((item) => {
                  const selected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                        selected
                          ? "border-[#54D9E8] bg-[#151C29] text-[#F5F7FA]"
                          : "border-[#263244] bg-[#080B12]/70 text-[#8995A7] hover:border-[#4285FF]/50 hover:text-[#F5F7FA]"
                      }`}
                    >
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[#54D9E8]">
                          {item.nodeCode}
                        </p>
                        <p className="font-display mt-1 text-base font-bold text-[#F5F7FA]">
                          {item.author}
                        </p>
                        <p className="text-xs text-[#8995A7]">
                          {item.role} · {item.company}
                        </p>
                      </div>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-all ${
                          selected
                            ? "bg-[#54D9E8] ring-4 ring-[#54D9E8]/20"
                            : "bg-[#263244]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[#263244] pt-4">
              <p className="font-mono-tech text-[11px] text-[#8995A7]">
                SIGNAL PATH: DHEERAJ ECOSYSTEM ↔ {active.company.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Active Testimonial Display */}
          <div className="arch-surface flex flex-col justify-between rounded-2xl p-7 sm:p-10 lg:col-span-7">
            <div>
              <Quote className="h-8 w-8 text-[#4285FF]" aria-hidden="true" />
              <blockquote className="font-display mt-6 text-xl leading-[1.45] font-medium text-[#F5F7FA] sm:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#263244] pt-6">
              <div>
                <p className="font-display text-lg font-bold text-[#F5F7FA]">
                  {active.author}
                </p>
                <p className="text-sm text-[#8995A7]">
                  {active.role}, {active.company}
                </p>
              </div>
              <span className="font-mono-tech rounded border border-[#263244] bg-[#080B12] px-3 py-1 text-xs text-[#54D9E8]">
                ENDORSEMENT // {active.index}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
