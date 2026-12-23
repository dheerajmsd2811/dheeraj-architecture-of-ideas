"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategoryFilter,
  type ProjectItem,
} from "@/data/projects";
import { ArrowUpRight, ExternalLink, Search, X, Globe, Layers } from "lucide-react";

function ProjectPreviewMedia({
  project,
  priority = false,
}: {
  project: ProjectItem;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} — ${project.category} live website preview`}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }

  // Coded architectural browser specimen when no bitmap screenshot exists (e.g. 1 Heart Care Services)
  return (
    <div className="blueprint-subgrid flex h-full w-full flex-col justify-between bg-[#080B12] p-6">
      <div className="flex items-center justify-between border-b border-[#263244] pb-3">
        <span className="font-mono-tech text-[11px] text-[#54D9E8]">
          {project.domain}
        </span>
        <span className="font-mono-tech rounded border border-[#263244] px-2 py-0.5 text-[10px] text-[#8995A7]">
          {project.region}
        </span>
      </div>
      <div className="my-auto py-4">
        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#4285FF] uppercase">
          {project.kicker}
        </p>
        <p className="font-display mt-2 text-2xl font-bold text-[#F5F7FA]">
          {project.title}
        </p>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#8995A7]">
          {project.summary}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.systemNodes.map((n) => (
          <span
            key={n}
            className="font-mono-tech rounded border border-[#263244] bg-[#0B1220] px-2 py-1 text-[10px] text-[#54D9E8]"
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectInspectorModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B12]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="arch-surface relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#263244] bg-[#0B1220]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#54D9E8]">
              PRODUCT // {project.index}
            </span>
            <span className="font-mono-tech rounded border border-[#263244] px-2 py-0.5 text-[11px] text-[#8995A7]">
              {project.region}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project inspector"
            className="rounded-lg border border-[#263244] p-2 text-[#8995A7] transition-colors hover:border-[#54D9E8] hover:text-[#F5F7FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Large preview frame */}
          <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#263244] bg-[#080B12]">
            <ProjectPreviewMedia project={project} priority />
          </div>

          {/* Details grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#54D9E8] uppercase">
                {project.kicker}
              </p>
              <h3
                id="inspector-project-title"
                className="font-display mt-2 text-3xl font-bold text-[#F5F7FA]"
              >
                {project.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#8995A7]">
                {project.description}
              </p>

              <div className="mt-6 rounded-lg border border-[#263244] bg-[#080B12]/70 p-4">
                <p className="font-mono-tech text-[11px] tracking-[0.15em] text-[#4285FF] uppercase">
                  Development Contribution
                </p>
                <p className="mt-1.5 text-sm text-[#F5F7FA]">{project.contribution}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 md:col-span-5">
              <div className="space-y-4">
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.15em] text-[#8995A7] uppercase">
                    Category &amp; Market
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F7FA]">
                    {project.category} · {project.region}
                  </p>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.15em] text-[#8995A7] uppercase">
                    Technologies Used
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#263244] bg-[#0B1220] px-2.5 py-1 text-xs text-[#F5F7FA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.15em] text-[#8995A7] uppercase">
                    System Architecture Nodes
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.systemNodes.map((node) => (
                      <li
                        key={node}
                        className="font-mono-tech flex items-center gap-2 text-xs text-[#54D9E8]"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#54D9E8]" />
                        <span>{node}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-[#263244] pt-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4285FF] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition-colors hover:bg-[#54D9E8] hover:text-[#080B12]"
                >
                  <span>Visit Live Website ({project.domain})</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#263244] px-5 py-2.5 text-xs font-medium text-[#8995A7] transition-colors hover:border-[#8995A7] hover:text-[#F5F7FA]"
                >
                  Return to Build Environment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChapterBuild() {
  const [filter, setFilter] = useState<ProjectCategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const map: Record<ProjectCategoryFilter, number> = {
      All: PROJECTS.length,
      Shopify: 0,
      Development: 0,
      "UI/UX & Dev": 0,
      Design: 0,
    };
    PROJECTS.forEach((p) => {
      map[p.shortCategory] += 1;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCategory = filter === "All" || p.shortCategory === filter;
      const matchesQuery =
        !q ||
        `${p.title} ${p.domain} ${p.region} ${p.category} ${p.tags.join(" ")} ${p.summary}`
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const visibleProjects =
    filter === "All" && !query.trim() && !showAll
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  return (
    <section
      id="build"
      data-chapter="build"
      aria-labelledby="build-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter annotation */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              04 // THE BUILD
            </span>
            <span className="text-xs text-[#8995A7]">
              Real-World Digital Products ({PROJECTS.length} Featured of 100+ Shipped)
            </span>
          </div>
          <Link
            href="/portfolio"
            className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#54D9E8] hover:underline"
          >
            <span>FULL ARCHIVE VIEW</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="build-heading"
              className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
            >
              Architecture materialized into live client products.
            </h2>
            <p className="mt-4 text-base text-[#8995A7]">
              Select any build to inspect its architecture, contribution, and live deployment
              across India, Australia, and the UAE.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8995A7]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client, region, stack..."
              aria-label="Search projects"
              className="w-full rounded-full border border-[#263244] bg-[#0B1220]/90 py-2.5 pr-4 pl-10 text-sm text-[#F5F7FA] placeholder:text-[#8995A7] focus:border-[#54D9E8] focus:outline-none"
            />
          </div>
        </div>

        {/* Category filter pills */}
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#54D9E8] bg-[#4285FF]/20 text-[#F5F7FA]"
                    : "border-[#263244] bg-[#0B1220]/70 text-[#8995A7] hover:border-[#4285FF]/50 hover:text-[#F5F7FA]"
                }`}
              >
                {cat}{" "}
                <span className="font-mono-tech ml-1 text-[11px] opacity-75">
                  ({counts[cat]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects showcase */}
        {visibleProjects.length === 0 ? (
          <div className="arch-surface mt-10 rounded-xl p-10 text-center">
            <p className="font-display text-lg text-[#F5F7FA]">
              No matching projects found.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                setQuery("");
              }}
              className="mt-4 rounded-full border border-[#263244] px-4 py-2 text-xs text-[#54D9E8] hover:border-[#54D9E8]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const isHeroRow = idx < 2 && filter === "All" && !query.trim();
              return (
                <article
                  key={project.id}
                  className={`arch-surface group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-[#4285FF]/60 ${
                    isHeroRow ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                  {/* Large Screenshot Preview */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} project`}
                    className={`relative block w-full overflow-hidden bg-[#080B12] text-left ${
                      isHeroRow
                        ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <ProjectPreviewMedia project={project} priority={idx < 2} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-transparent to-transparent"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="font-mono-tech rounded bg-[#080B12]/85 px-2.5 py-1 text-[10px] tracking-wider text-[#54D9E8] backdrop-blur-sm">
                        {project.index} // {project.shortCategory.toUpperCase()}
                      </span>
                    </div>
                  </button>

                  {/* Product Metadata */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isHeroRow ? "lg:col-span-5 lg:p-7" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8995A7]">
                        <span className="font-mono-tech text-[#54D9E8]">
                          {project.kicker}
                        </span>
                        <span className="font-mono-tech inline-flex items-center gap-1">
                          <Globe className="h-3 w-3" aria-hidden="true" />
                          {project.region}
                        </span>
                      </div>

                      <h3 className="font-display mt-2 text-2xl font-bold text-[#F5F7FA]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#8995A7]">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[#263244] bg-[#080B12]/80 px-2.5 py-0.5 text-[11px] text-[#8995A7]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#263244]/80 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:text-[#54D9E8]"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#4285FF]" aria-hidden="true" />
                        <span>Inspect Build</span>
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 text-xs text-[#54D9E8] hover:underline"
                      >
                        <span>{project.domain}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Expand all 12 projects toggle */}
        {filter === "All" && !query.trim() && filteredProjects.length > 6 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-[#263244] bg-[#0B1220] px-6 py-3 text-xs font-medium tracking-wider text-[#F5F7FA] transition-colors hover:border-[#54D9E8] hover:text-[#54D9E8]"
            >
              {showAll
                ? "SHOW COMPACT FEATURED VIEW (6)"
                : `REVEAL ALL ${PROJECTS.length} FEATURED PRODUCTS`}
            </button>
          </div>
        )}
      </div>

      {/* Foreground Project Inspector Overlay */}
      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
