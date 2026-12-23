import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { ContactSubmissionForm } from "@/components/chapters/ChapterNextBuild";
import { PROFILE, SITE_URL } from "@/data/profile";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Hire a Web Developer in Bangalore | Contact Dheeraj Kumar",
  description:
    "Contact Dheeraj Kumar for freelance web development, Shopify stores, WordPress websites, and UI/UX design in Bengaluru, India, Australia, and the UAE.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <SubpageShell>
      <div className="border-b border-[#263244] pb-8">
        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
          09 // COLLABORATION &amp; CONTACT
        </span>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-5xl">
          EVERY GREAT PRODUCT STARTS WITH A CONVERSATION.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#8995A7]">
          Have an idea, a challenge or a product worth building? Let&apos;s turn it into
          something real.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="arch-surface rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F5F7FA]">
              Direct Channels
            </h2>
            <p className="mt-2 text-sm text-[#8995A7]">
              Reach out directly via email, phone, or social links — or submit the inquiry
              form alongside.
            </p>

            <div className="mt-6 space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-sm text-[#F5F7FA] hover:text-[#54D9E8]"
              >
                <Mail className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 text-sm text-[#F5F7FA] hover:text-[#54D9E8]"
              >
                <Phone className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#8995A7] hover:text-[#54D9E8]"
              >
                <MapPin className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                <span>
                  {PROFILE.location} ({PROFILE.coordinates})
                </span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#263244] pt-5">
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#263244] bg-[#080B12] px-3 py-1.5 text-xs text-[#F5F7FA] hover:border-[#54D9E8] hover:text-[#54D9E8]"
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="arch-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display mb-5 text-2xl font-bold text-[#F5F7FA]">
            Project Inquiry
          </h2>
          <ContactSubmissionForm defaultService={service || ""} />
        </div>
      </div>
    </SubpageShell>
  );
}
