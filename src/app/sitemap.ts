import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { SERVICES } from "@/data/skills";
import { JOURNAL_ENTRIES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");

  const staticRoutes = [
    "",
    "/about",
    "/portfolio",
    "/services",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes = SERVICES.map((svc) => ({
    url: `${SITE_URL}/services/${svc.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = JOURNAL_ENTRIES.map((entry) => ({
    url: `${SITE_URL}/blog/${entry.slug}`,
    lastModified: new Date(entry.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
