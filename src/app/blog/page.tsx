import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  title: "Technical Journal & Documentation",
  description:
    "Engineering journal and publishing architecture by Dheeraj Kumar covering Shopify multi-language storefronts, WordPress/Elementor CMS handovers, and mobile-first responsive engineering.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  return (
    <SubpageShell>
      <BlogIndexClient />
    </SubpageShell>
  );
}
