"use client";

import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function ChapterBlueprint() {
  const facts = [
    { label: "Location", value: PROFILE.location },
    { label: "Born", value: `${PROFILE.dob} · ${PROFILE.bornIn}` },
    { label: "Education", value: PROFILE.education },
    { label: "Experience", value: `${PROFILE.yearsExperience} Shipping Web Projects` },
    { label: "Delivery", value: `${PROFILE.websitesLive} Live Client Websites` },
    { label: "Markets", value: PROFILE.markets },
  ];

  return (
    <section
      id="blueprint"
      data-chapter="blueprint"
      aria-labelledby="blueprint-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter annotation */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              02 // THE BLUEPRINT
            </span>
            <span className="text-xs text-[#8995A7]">About Me &amp; Architecture</span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8995A7]">
            SYS-SPEC // {PROFILE.availability.toUpperCase()}
          </span>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <h2
              id="blueprint-heading"
              className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
            >
              {PROFILE.aboutHeading}
            </h2>

            <p className="mt-6 text-lg font-medium leading-relaxed text-[#54D9E8]">
              {PROFILE.aboutLead}
            </p>

            <div className="mt-6 space-y-5 text-base leading-[1.75] text-[#8995A7]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Design Philosophy architectural inset */}
            <blockquote className="mt-9 border-l-2 border-[#4285FF] bg-[#0B1220]/70 px-6 py-5">
              <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#54D9E8] uppercase">
                {PROFILE.designPhilosophy.label}
              </p>
              <p className="font-display mt-2 text-xl font-medium text-[#F5F7FA]">
                &ldquo;{PROFILE.designPhilosophy.quote}&rdquo;
              </p>
              <footer className="font-mono-tech mt-2 text-xs text-[#8995A7]">
                — {PROFILE.designPhilosophy.attribution}
              </footer>
            </blockquote>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F7FA] underline decoration-[#4285FF] underline-offset-8 transition-colors hover:text-[#54D9E8]"
              >
                <span>Open Full About Specification</span>
                <ArrowUpRight className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right blueprint portrait & structural metadata */}
          <div className="lg:col-span-5">
            <div className="arch-surface relative overflow-hidden rounded-xl p-5">
              {/* Architectural corner ticks */}
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#8995A7]">
                  PROFILE // DK-1998
                </span>
                <span className="font-mono-tech text-[11px] text-[#54D9E8]">
                  {PROFILE.coordinates}
                </span>
              </div>

              <div className="blueprint-subgrid relative aspect-[4/4.4] w-full overflow-hidden rounded-lg border border-[#263244] bg-[#080B12]">
                <Image
                  src={PROFILE.portraitImage}
                  alt="Dheeraj Kumar — Web Developer and UI/UX Designer in Bengaluru"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top opacity-92 transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-transparent opacity-80"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-bold text-[#F5F7FA]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#54D9E8]">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="rounded border border-[#263244] bg-[#080B12]/85 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[#F5F7FA]">
                    {PROFILE.yearsExperience}
                  </span>
                </div>
              </div>

              {/* Structural specifications */}
              <dl className="mt-5 divide-y divide-[#263244]/80 border-t border-[#263244]/80">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                  >
                    <dt className="font-mono-tech tracking-wider text-[#8995A7] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-[#F5F7FA]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
