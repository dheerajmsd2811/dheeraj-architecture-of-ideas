import type { Metadata } from "next";
import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { SERVICES } from "@/data/skills";
import { SITE_URL } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Web Design & Development Services in Bangalore",
  description:
    "UI/UX design, custom web development, Shopify stores, responsive design, WordPress CMS development, and ongoing website management in Bengaluru.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  return (
    <SubpageShell>
      <div className="border-b border-[#263244] pb-8">
        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
          03 // CAPABILITIES &amp; SERVICES
        </span>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-5xl">
          Web Design &amp; Development Services
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#8995A7]">
          Six core services designed to take ideas from wireframes and brand direction to
          fast, maintainable websites and online stores.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((svc) => (
          <Link
            key={svc.id}
            href={`/services/${svc.id}`}
            className="arch-surface group flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#54D9E8]/60"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[#54D9E8]">{svc.index}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8995A7] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#54D9E8]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold text-[#F5F7FA]">
                {svc.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8995A7]">
                {svc.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#263244] pt-4">
              {svc.deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded border border-[#263244] bg-[#080B12] px-2 py-0.5 text-[11px] text-[#8995A7]"
                >
                  {d}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </SubpageShell>
  );
}
