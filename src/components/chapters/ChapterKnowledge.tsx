"use client";

import { EDUCATION } from "@/data/journey";
import { GraduationCap, BookOpenCheck } from "lucide-react";

export function ChapterKnowledge() {
  const edu = EDUCATION[0];

  return (
    <section
      id="knowledge"
      data-chapter="knowledge"
      aria-labelledby="knowledge-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              06 // THE KNOWLEDGE BASE
            </span>
            <span className="text-xs text-[#8995A7]">
              Education &amp; Continuous Learning
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8995A7]">
            VERIFIED ACADEMIC RECORD
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2
              id="knowledge-heading"
              className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl"
            >
              Where UX theory meets front-end engineering.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8995A7]">
              Formal academic training in user experience design and web development forms the
              structural foundation behind every wireframe, Shopify theme, and WordPress build
              I ship in production.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs text-[#8995A7]">
              <BookOpenCheck className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
              <span>
                Continuous practice across responsive layout standards, accessibility, and
                modern CMS/e-commerce tooling.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="arch-surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#263244] pb-4">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#54D9E8]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs tracking-[0.16em] text-[#54D9E8]">
                    {edu.code} // {edu.period.toUpperCase()}
                  </span>
                </div>
                <span className="font-mono-tech rounded border border-[#263244] bg-[#080B12] px-2.5 py-1 text-[11px] text-[#8995A7]">
                  {edu.institution}
                </span>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold text-[#F5F7FA]">
                {edu.qualification}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#8995A7]">
                {edu.details}
              </p>

              {/* Connected Knowledge Nodes */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {edu.pillars.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="flex items-center justify-between rounded-lg border border-[#263244] bg-[#080B12]/75 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-[#F5F7FA]">{pillar}</span>
                    <span className="font-mono-tech text-[11px] text-[#4285FF]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
