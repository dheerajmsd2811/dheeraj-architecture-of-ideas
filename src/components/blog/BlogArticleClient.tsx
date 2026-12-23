"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { JournalEntry } from "@/data/journal";
import { CodeHighlighter } from "@/components/blog/CodeHighlighter";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";

export function BlogArticleClient({
  entry,
  related,
}: {
  entry: JournalEntry;
  related: JournalEntry[];
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-[57px] z-40 h-0.5 bg-[#263244]"
      >
        <div
          className="h-full bg-gradient-to-r from-[#4285FF] to-[#54D9E8] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#8995A7] transition-colors hover:text-[#54D9E8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Documentation</span>
        </Link>
        <span className="font-mono-tech text-xs text-[#54D9E8] tabular-nums">
          READ PROGRESS // {progress}%
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Article Body */}
        <article className="lg:col-span-8">
          <header className="border-b border-[#263244] pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs text-[#54D9E8]">
                {entry.index} // {entry.category}
              </span>
              <span className="font-mono-tech rounded border border-[#4285FF]/40 bg-[#4285FF]/10 px-2.5 py-0.5 text-[10px] text-[#54D9E8] uppercase">
                {entry.statusLabel}
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl leading-[1.12] font-bold text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              {entry.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#8995A7]">
              {entry.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#8995A7]">
              <span className="font-medium text-[#F5F7FA]">{entry.author.name}</span>
              <span>·</span>
              <span>{entry.publishedAt}</span>
              <span>·</span>
              <span>{entry.readingTime}</span>
            </div>
          </header>

          <div className="mt-8 space-y-10">
            {entry.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#8995A7]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {section.codeBlock && (
                  <CodeHighlighter
                    code={section.codeBlock.code}
                    language={section.codeBlock.language}
                    filename={section.codeBlock.filename}
                  />
                )}

                {section.callout && (
                  <div className="mt-6 rounded-xl border border-[#4285FF]/40 bg-[#0B1220] p-5">
                    <div className="flex items-center gap-2 text-[#54D9E8]">
                      <Info className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono-tech text-xs tracking-wider uppercase">
                        {section.callout.title}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-[#263244] pt-6">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#263244] bg-[#0B1220] px-2.5 py-1 font-mono-tech text-xs text-[#8995A7]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* Sticky Table of Contents & Related */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="arch-surface rounded-xl p-5">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#54D9E8] uppercase">
                Table of Contents
              </p>
              <nav aria-label="Article table of contents" className="mt-3 space-y-2">
                {entry.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-xs leading-relaxed text-[#8995A7] transition-colors hover:text-[#F5F7FA]"
                  >
                    {s.heading}
                  </a>
                ))}
              </nav>
            </div>

            {related.length > 0 && (
              <div className="arch-surface rounded-xl p-5">
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#8995A7] uppercase">
                  Related Documentation
                </p>
                <div className="mt-3 space-y-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/blog/${r.slug}`}
                      className="group block rounded-lg border border-[#263244] bg-[#080B12]/70 p-3 transition-colors hover:border-[#54D9E8]"
                    >
                      <span className="font-mono-tech text-[10px] text-[#54D9E8]">
                        {r.index} · {r.category}
                      </span>
                      <p className="font-display mt-1 text-sm font-semibold text-[#F5F7FA] group-hover:text-[#54D9E8]">
                        {r.title}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#8995A7]">
                        <span>Read</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
