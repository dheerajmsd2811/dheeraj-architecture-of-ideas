import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { ChapterBuild } from "@/components/chapters/ChapterBuild";
import { PROJECTS } from "@/data/projects";
import { PROFILE, SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  title: "Portfolio — 100+ Websites & Shopify Stores",
  description:
    "Selected websites, Shopify stores, WordPress builds, and UI/UX work by Dheeraj Kumar across India, Australia, and the UAE.",
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
};

export default function PortfolioPage() {
  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Dheeraj Kumar Portfolio",
    url: `${SITE_URL}/portfolio`,
    hasPart: PROJECTS.map((p) => ({
      "@type": "CreativeWork",
      name: p.title,
      description: p.description,
      url: p.liveUrl,
      creator: { "@type": "Person", name: PROFILE.name },
    })),
  };

  return (
    <SubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
      <div className="-mt-16">
        <ChapterBuild />
      </div>
    </SubpageShell>
  );
}
