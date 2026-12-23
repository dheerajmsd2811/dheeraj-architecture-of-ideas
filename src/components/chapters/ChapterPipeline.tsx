"use client";

import { useState } from "react";
import { EXPERIENCES } from "@/data/journey";
import { GitCommitHorizontal, ArrowRight } from "lucide-react";

export function ChapterPipeline() {
  // Default to the latest active role (Bova Technologies / KlipIt)
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[EXPERIENCES.length - 1].id);
  const activeExp = EXPERIENCES.find((e) => e.id === activeId) ?? EXPERIENCES[0];

  return (
    <section
      id="pipeline"
      data-chapter="pipeline"
      aria-labelledby="pipeline-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              05 // THE PIPELINE
            </span>
            <span className="text-xs text-[#8995A7]">
              Engineering Experience (2021 – Present)
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8995A7]">
            PROGRESSION // 5+ YEARS IN PRODUCTION
          </span>
        </div>

        <div className="mb-12 max-w-3xl">
          <h2
            id="pipeline-heading"
            className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
          >
            From foundational front-end craft to shipping product experiences.
          </h2>
          <p className="mt-4 text-base text-[#8995A7]">
            Each agency and product team shaped how I structure interfaces, build WordPress and
            Shopify systems, and deliver reliable production websites.
          </p>
        </div>

        {/* Connected Horizontal Engineering Pipeline */}
        <div className="arch-surface rounded-2xl p-6 sm:p-8">
          {/* Pipeline Flow Rail */}
          <div className="relative mb-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-6 left-6 hidden h-px bg-gradient-to-r from-[#263244] via-[#4285FF] to-[#54D9E8] lg:block"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = exp.id === activeExp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setActiveId(exp.id)}
                    aria-pressed={isActive}
                    className={`relative flex flex-col rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-[#54D9E8] bg-[#151C29] shadow-lg shadow-[#4285FF]/10"
                        : "border-[#263244] bg-[#080B12]/80 hover:border-[#4285FF]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#54D9E8]">
                        {exp.stageCode}
                      </span>
                      <GitCommitHorizontal
                        className={`h-4 w-4 ${
                          isActive ? "text-[#54D9E8]" : "text-[#4285FF]/60"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-mono-tech mt-3 text-xs text-[#8995A7]">{exp.period}</p>
                    <h3 className="font-display mt-1 text-base font-bold text-[#F5F7FA]">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#8995A7]">{exp.role}</p>

                    {idx < EXPERIENCES.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-3 hidden h-3.5 w-3.5 text-[#4285FF]/60 lg:block"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Specification */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#263244] pt-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech rounded border border-[#54D9E8]/40 bg-[#080B12] px-2.5 py-1 text-[11px] text-[#54D9E8]">
                  {activeExp.period}
                </span>
                <span className="font-mono-tech text-xs tracking-wider text-[#8995A7] uppercase">
                  {activeExp.pipelinePhase}
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                {activeExp.role} — {activeExp.company}
              </h3>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#8995A7]">
                {activeExp.details}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#263244] bg-[#080B12]/75 p-5">
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#8995A7] uppercase">
                  Core Engineering Focus
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeExp.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 text-sm text-[#F5F7FA]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4285FF]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
