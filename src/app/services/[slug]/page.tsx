import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubpageShell } from "@/components/SubpageShell";
import { SERVICES } from "@/data/skills";
import { SITE_URL } from "@/data/profile";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.id === slug);
  if (!svc) return {};

  return {
    title: svc.subpageHeadline,
    description: svc.subpageLead,
    alternates: {
      canonical: `${SITE_URL}/services/${svc.id}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.id === slug);
  if (!svc) notFound();

  return (
    <SubpageShell>
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#8995A7] hover:text-[#54D9E8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>All Services</span>
      </Link>

      <div className="mt-6 border-b border-[#263244] pb-10">
        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
          SERVICE // {svc.index} — {svc.title.toUpperCase()}
        </span>
        <h1 className="font-display mt-3 text-4xl font-bold text-[#F5F7FA] sm:text-5xl">
          {svc.subpageHeadline}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#8995A7]">
          {svc.subpageLead}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">Approach</h2>
          {svc.approach.map((p, idx) => (
            <p key={idx} className="text-base leading-[1.75] text-[#8995A7]">
              {p}
            </p>
          ))}

          <h2 className="font-display pt-6 text-2xl font-bold text-[#F5F7FA]">
            Delivery Process
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {svc.process.map((step) => (
              <div key={step.step} className="arch-surface rounded-xl p-5">
                <span className="font-mono-tech text-xs text-[#54D9E8]">
                  {step.step}
                </span>
                <h3 className="font-display mt-1.5 text-lg font-bold text-[#F5F7FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#8995A7]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="arch-surface rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F5F7FA]">
              What&apos;s Included
            </h2>
            <ul className="mt-4 space-y-3">
              {svc.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F7FA]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#54D9E8]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/contact?service=${encodeURIComponent(svc.title)}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4285FF] px-5 py-3 text-sm font-medium text-[#F5F7FA] hover:bg-[#54D9E8] hover:text-[#080B12]"
            >
              <span>Inquire About {svc.title}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="arch-surface rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F5F7FA]">
              Common Questions
            </h2>
            <div className="mt-4 space-y-4 divide-y divide-[#263244]">
              {svc.faqs.map((faq) => (
                <div key={faq.question} className="pt-4 first:pt-0">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">{faq.question}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8995A7]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </SubpageShell>
  );
}
