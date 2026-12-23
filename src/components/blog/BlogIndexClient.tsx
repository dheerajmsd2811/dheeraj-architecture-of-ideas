"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  JOURNAL_CATEGORIES,
  JOURNAL_ENTRIES,
  PUBLISHED_ARTICLE_COUNT,
  type JournalCategory,
} from "@/data/journal";
import { Search, ArrowUpRight, BookOpen, Rss, Tag } from "lucide-react";

const PAGE_SIZE = 2;

export function BlogIndexClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | JournalCategory>("All");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    JOURNAL_ENTRIES.forEach((e) => e.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ENTRIES.filter((entry) => {
      const matchCat = category === "All" || entry.category === category;
      const matchTag = selectedTag === "All" || entry.tags.includes(selectedTag);
      const matchQuery =
        !q ||
        `${entry.title} ${entry.subtitle} ${entry.excerpt} ${entry.tags.join(" ")} ${entry.category}`
          .toLowerCase()
          .includes(q);
      return matchCat && matchTag && matchQuery;
    });
  }, [query, category, selectedTag]);

  const featured = JOURNAL_ENTRIES.filter((e) => e.featured);
  const paginated = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div>
      {/* Header */}
      <div className="border-b border-[#263244] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
            08 // DOCUMENTATION &amp; TECHNICAL JOURNAL
          </span>
          <Link
            href="/rss.xml"
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#263244] px-3 py-1 text-xs text-[#8995A7] hover:border-[#54D9E8] hover:text-[#54D9E8]"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RSS Feed</span>
          </Link>
        </div>

        <h1 className="font-display mt-4 text-4xl font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-5xl">
          Engineering Journal &amp; Architecture Notes
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8995A7]">
          The documentation and research layer of Dheeraj&apos;s developer ecosystem. Built
          with full search, taxonomy filtering, syntax-highlighted code blocks, reading
          progress, and{" "}
          <code className="font-mono-tech text-xs text-[#54D9E8]">BlogPosting</code>{" "}
          structured metadata.
        </p>

        {/* Transparent Publishing Status */}
        <div className="mt-6 rounded-xl border border-[#4285FF]/40 bg-[#0B1220]/90 p-4 text-xs text-[#8995A7]">
          <span className="font-mono-tech font-medium text-[#54D9E8]">
            PUBLISHING STATUS ({PUBLISHED_ARTICLE_COUNT} HISTORICAL POSTS):
          </span>{" "}
          The live portfolio at{" "}
          <code className="font-mono-tech text-[#F5F7FA]">
            dheeraj-the-developer.vercel.app
          </code>{" "}
          contained no published blog articles yet. Rather than inventing fake post
          history, the entries below are clearly labeled{" "}
          <strong className="text-[#F5F7FA]">Architectural Specimens</strong> grounded
          strictly in Dheeraj&apos;s verified Shopify, WordPress, and frontend builds.
        </div>
      </div>

      {/* Featured Articles Strip */}
      <section aria-labelledby="featured-docs-heading" className="mt-10">
        <h2
          id="featured-docs-heading"
          className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#8995A7] uppercase"
        >
          Featured Architectural Specimens
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((item) => (
            <article
              key={item.slug}
              className="arch-surface flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#54D9E8]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[#54D9E8]">
                    {item.index} · {item.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#8995A7]">
                    {item.readingTime}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold text-[#F5F7FA]">
                  <Link href={`/blog/${item.slug}`} className="hover:text-[#54D9E8]">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8995A7]">
                  {item.subtitle}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#263244] pt-4">
                <span className="font-mono-tech text-[10px] text-[#4285FF] uppercase">
                  {item.statusLabel}
                </span>
                <Link
                  href={`/blog/${item.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#54D9E8] hover:underline"
                >
                  <span>Read</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Search, Category & Tag Controls */}
      <section aria-labelledby="all-docs-heading" className="mt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2
            id="all-docs-heading"
            className="font-display text-2xl font-bold text-[#F5F7FA]"
          >
            All Documentation ({filtered.length})
          </h2>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8995A7]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search articles or tags..."
              aria-label="Search documentation articles"
              className="w-full rounded-full border border-[#263244] bg-[#0B1220] py-2 pr-4 pl-10 text-sm text-[#F5F7FA] placeholder:text-[#8995A7] focus:border-[#54D9E8] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(["All", ...JOURNAL_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-pressed={category === cat}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "border-[#54D9E8] bg-[#4285FF]/20 text-[#F5F7FA]"
                  : "border-[#263244] bg-[#0B1220] text-[#8995A7] hover:text-[#F5F7FA]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tag Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Tag className="mr-1 h-3.5 w-3.5 text-[#8995A7]" aria-hidden="true" />
          {allTags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setSelectedTag(t);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded border px-2 py-0.5 font-mono-tech text-[11px] transition-colors ${
                selectedTag === t
                  ? "border-[#54D9E8] text-[#54D9E8]"
                  : "border-[#263244] text-[#8995A7] hover:text-[#F5F7FA]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Article Listing */}
        {paginated.length === 0 ? (
          <div className="arch-surface mt-8 rounded-xl p-10 text-center">
            <p className="font-display text-lg text-[#F5F7FA]">
              No matching documentation entries found.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setSelectedTag("All");
              }}
              className="mt-4 rounded-full border border-[#263244] px-4 py-2 text-xs text-[#54D9E8]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {paginated.map((entry) => (
              <article
                key={entry.slug}
                className="arch-surface rounded-2xl p-6 transition-all hover:border-[#4285FF]/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[#54D9E8]">
                    {entry.index} // {entry.category}
                  </span>
                  <span className="font-mono-tech text-xs text-[#8995A7]">
                    {entry.publishedAt} · {entry.readingTime}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-2xl font-bold text-[#F5F7FA]">
                  <Link href={`/blog/${entry.slug}`} className="hover:text-[#54D9E8]">
                    {entry.title}
                  </Link>
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#8995A7]">
                  {entry.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#263244] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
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
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#54D9E8] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Article</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Pagination */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="rounded-full border border-[#263244] bg-[#0B1220] px-6 py-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#54D9E8] hover:text-[#54D9E8]"
            >
              Load More Articles ({filtered.length - paginated.length} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
