"use client";

import Link from "next/link";
import { JOURNAL_ENTRIES, PUBLISHED_ARTICLE_COUNT } from "@/data/journal";
import { ArrowUpRight, BookOpen, Rss } from "lucide-react";

export function ChapterDocumentation() {
  return (
    <section
      id="documentation"
      data-chapter="documentation"
      aria-labelledby="documentation-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              08 // THE DOCUMENTATION
            </span>
            <span className="text-xs text-[#8995A7]">
              Technical Journal &amp; Publishing Layer
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/rss.xml"
              className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#8995A7] hover:text-[#54D9E8]"
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
              <span>RSS</span>
            </Link>
            <Link
              href="/blog"
              className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#54D9E8] hover:underline"
            >
              <span>OPEN /BLOG</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="documentation-heading"
              className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
            >
              The research and documentation layer of the ecosystem.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8995A7]">
              A full editorial publishing architecture at{" "}
              <code className="font-mono-tech text-xs text-[#54D9E8]">/blog</code> with
              search, category/tag filtering, table of contents, reading progress, syntax
              highlighting, JSON-LD{" "}
              <code className="font-mono-tech text-xs text-[#54D9E8]">BlogPosting</code>{" "}
              metadata, sitemap, and RSS feed.
            </p>
          </div>

          <div className="rounded-lg border border-[#263244] bg-[#0B1220]/85 px-4 py-3 text-xs text-[#8995A7]">
            <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[#54D9E8] uppercase">
              ARCHIVE STATUS // {PUBLISHED_ARTICLE_COUNT} HISTORICAL POSTS
            </span>
            <span className="mt-1 block">
              The original portfolio had no published articles yet; preview cards below show
              clearly labeled architectural specimens.
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {JOURNAL_ENTRIES.map((entry) => (
            <article
              key={entry.slug}
              className="arch-surface flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#4285FF]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] text-[#54D9E8]">
                    {entry.index}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#8995A7]">
                    {entry.readingTime}
                  </span>
                </div>

                <p className="font-mono-tech mt-3 text-[10px] tracking-wider text-[#4285FF] uppercase">
                  {entry.statusLabel}
                </p>

                <h3 className="font-display mt-2 text-xl font-bold leading-snug text-[#F5F7FA]">
                  <Link
                    href={`/blog/${entry.slug}`}
                    className="transition-colors hover:text-[#54D9E8]"
                  >
                    {entry.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#8995A7]">
                  {entry.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-[#263244] pt-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {entry.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#263244] bg-[#080B12] px-2 py-0.5 text-[11px] text-[#8995A7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${entry.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F7FA] hover:text-[#54D9E8]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#54D9E8]" aria-hidden="true" />
                  <span>Read Architectural Specimen</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
