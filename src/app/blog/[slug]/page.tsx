import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JOURNAL_ENTRIES } from "@/data/journal";
import { SITE_URL } from "@/data/profile";
import { SubpageShell } from "@/components/SubpageShell";
import { BlogArticleClient } from "@/components/blog/BlogArticleClient";

export function generateStaticParams() {
  return JOURNAL_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((e) => e.slug === slug);
  if (!entry) return {};

  return {
    title: entry.title,
    description: entry.excerpt,
    alternates: {
      canonical: `${SITE_URL}/blog/${entry.slug}`,
    },
    openGraph: {
      type: "article",
      title: entry.title,
      description: entry.excerpt,
      publishedTime: entry.publishedAt,
      authors: [entry.author.name],
      tags: entry.tags,
      url: `${SITE_URL}/blog/${entry.slug}`,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((e) => e.slug === slug);
  if (!entry) notFound();

  const related = JOURNAL_ENTRIES.filter((e) => e.slug !== entry.slug).slice(0, 2);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: entry.title,
    description: entry.excerpt,
    datePublished: entry.publishedAt,
    author: {
      "@type": "Person",
      name: entry.author.name,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${entry.slug}`,
    },
    keywords: entry.tags.join(", "),
  };

  return (
    <SubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <BlogArticleClient entry={entry} related={related} />
    </SubpageShell>
  );
}
