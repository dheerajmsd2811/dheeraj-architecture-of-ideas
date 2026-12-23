import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { PROFILE, SITE_URL } from "@/data/profile";
import { DISCIPLINES } from "@/data/skills";
import { EDUCATION, EXPERIENCES, TESTIMONIALS } from "@/data/journey";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Dheeraj Kumar | Web Developer in Bangalore",
  description:
    "About Dheeraj Kumar — BSc UX Design & Development graduate and Bengaluru-based Web Developer, WordPress Developer & Shopify Developer with 5+ years and 100+ live websites.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <SubpageShell>
      <div className="border-b border-[#263244] pb-10">
        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
          01 // ABOUT DHEERAJ KUMAR · {PROFILE.yearsExperience} EXPERIENCE
        </span>
        <h1 className="font-display mt-4 max-w-4xl text-4xl leading-[1.08] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-5xl">
          About Dheeraj Kumar, Web Developer in Bangalore.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-[#54D9E8]">{PROFILE.aboutLead}</p>
      </div>

      {/* Bio + Facts */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-[1.75] text-[#8995A7] lg:col-span-7">
          {PROFILE.aboutParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          <blockquote className="mt-8 border-l-2 border-[#4285FF] bg-[#0B1220] px-6 py-5">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#54D9E8] uppercase">
              {PROFILE.designPhilosophy.label}
            </p>
            <p className="font-display mt-2 text-xl font-medium text-[#F5F7FA]">
              &ldquo;{PROFILE.designPhilosophy.quote}&rdquo;
            </p>
          </blockquote>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-[#4285FF] px-6 py-3 text-sm font-medium text-[#F5F7FA] hover:bg-[#54D9E8] hover:text-[#080B12]"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#263244] px-6 py-3 text-sm font-medium text-[#F5F7FA] hover:border-[#54D9E8]"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="arch-surface rounded-2xl p-6">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-[#263244] bg-[#080B12]">
              <Image
                src={PROFILE.portraitImage}
                alt="Dheeraj Kumar portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>

            <dl className="mt-5 divide-y divide-[#263244] text-xs">
              <div className="flex justify-between py-2.5">
                <dt className="font-mono-tech text-[#8995A7] uppercase">Born</dt>
                <dd className="font-medium text-[#F5F7FA]">
                  {PROFILE.dob} · {PROFILE.bornIn}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-mono-tech text-[#8995A7] uppercase">Based In</dt>
                <dd className="font-medium text-[#F5F7FA]">{PROFILE.location}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-mono-tech text-[#8995A7] uppercase">Education</dt>
                <dd className="font-medium text-[#F5F7FA]">{PROFILE.education}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-mono-tech text-[#8995A7] uppercase">Experience</dt>
                <dd className="font-medium text-[#F5F7FA]">
                  {PROFILE.yearsExperience} · {PROFILE.websitesLive} Live Sites
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Disciplines */}
      <section className="mt-20 border-t border-[#263244] pt-12">
        <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
          Verified Disciplines
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {DISCIPLINES.map((d) => (
            <div key={d.index} className="arch-surface rounded-xl p-5">
              <span className="font-mono-tech text-xs text-[#54D9E8]">{d.index}</span>
              <h3 className="font-display mt-2 text-lg font-bold text-[#F5F7FA]">
                {d.title}
              </h3>
              <p className="mt-2 text-sm text-[#8995A7]">{d.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[#263244] px-2 py-0.5 font-mono-tech text-[11px] text-[#8995A7]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education */}
      <section className="mt-20 grid grid-cols-1 gap-10 border-t border-[#263244] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
            Work Experience
          </h2>
          <div className="mt-6 space-y-4">
            {[...EXPERIENCES].reverse().map((exp) => (
              <div key={exp.id} className="arch-surface rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                    {exp.role} · {exp.company}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#54D9E8]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#8995A7]">{exp.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">Education</h2>
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="arch-surface mt-6 rounded-xl p-6">
              <span className="font-mono-tech text-xs text-[#54D9E8]">
                {edu.period} · {edu.institution}
              </span>
              <h3 className="font-display mt-2 text-xl font-bold text-[#F5F7FA]">
                {edu.qualification}
              </h3>
              <p className="mt-2 text-sm text-[#8995A7]">{edu.details}</p>
            </div>
          ))}

          <h2 className="font-display mt-10 text-2xl font-bold text-[#F5F7FA]">
            Endorsements
          </h2>
          <div className="mt-4 space-y-4">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="arch-surface rounded-xl p-5">
                <p className="text-sm leading-relaxed text-[#F5F7FA]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-mono-tech mt-3 text-xs text-[#54D9E8]">
                  {t.author} — {t.role}, {t.company}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
