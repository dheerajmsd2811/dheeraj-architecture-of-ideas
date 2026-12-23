"use client";

import { useState } from "react";
import Link from "next/link";
import { DISCIPLINES, SERVICES, SKILL_MODULES } from "@/data/skills";
import { ArrowUpRight, Layers, Cpu } from "lucide-react";

export function ChapterEngine() {
  const [activeModuleId, setActiveModuleId] = useState<string>(SKILL_MODULES[0].id);
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const activeModule =
    SKILL_MODULES.find((m) => m.id === activeModuleId) ?? SKILL_MODULES[0];
  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  const isConnected = (id: string) =>
    id === activeModule.id || activeModule.connectedTo.includes(id);

  return (
    <section
      id="engine"
      data-chapter="engine"
      aria-labelledby="engine-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              03 // THE ENGINE
            </span>
            <span className="text-xs text-[#8995A7]">
              Technical Capabilities &amp; Service Architecture
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8995A7]">
            SELECT A MODULE TO INSPECT CONNECTIONS
          </span>
        </div>

        <div className="mb-12 max-w-3xl">
          <h2
            id="engine-heading"
            className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-4xl lg:text-5xl"
          >
            Interconnected systems built for speed, clarity, and maintainability.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8995A7]">
            Every capability connects directly to production outcomes—from UX wireframes and
            custom Shopify themes to WordPress CMS architecture and responsive front-end QA.
          </p>
        </div>

        {/* Interconnected Technical System Graph + Active Module Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive 4-Module System Matrix with SVG Connection Lines */}
          <div className="relative lg:col-span-7">
            <div className="arch-surface relative rounded-xl p-5 sm:p-6">
              {/* Architectural SVG bus lines connecting modules */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 320"
                className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-60 sm:block"
                preserveAspectRatio="none"
              >
                <line
                  x1="150"
                  y1="85"
                  x2="450"
                  y2="85"
                  stroke={
                    isConnected("wordpress-cms") && isConnected("shopify-commerce")
                      ? "#54D9E8"
                      : "#263244"
                  }
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <line
                  x1="150"
                  y1="235"
                  x2="450"
                  y2="235"
                  stroke={
                    isConnected("frontend-engineering") && isConnected("ui-ux-systems")
                      ? "#54D9E8"
                      : "#263244"
                  }
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <line
                  x1="150"
                  y1="85"
                  x2="150"
                  y2="235"
                  stroke={
                    isConnected("wordpress-cms") && isConnected("frontend-engineering")
                      ? "#4285FF"
                      : "#263244"
                  }
                  strokeWidth="1.4"
                />
                <line
                  x1="450"
                  y1="85"
                  x2="450"
                  y2="235"
                  stroke={
                    isConnected("shopify-commerce") && isConnected("ui-ux-systems")
                      ? "#4285FF"
                      : "#263244"
                  }
                  strokeWidth="1.4"
                />
                <line
                  x1="150"
                  y1="85"
                  x2="450"
                  y2="235"
                  stroke="#4285FF"
                  strokeOpacity={activeModule.id === "wordpress-cms" || activeModule.id === "ui-ux-systems" ? 0.65 : 0.18}
                  strokeWidth="1.2"
                />
                <line
                  x1="450"
                  y1="85"
                  x2="150"
                  y2="235"
                  stroke="#54D9E8"
                  strokeOpacity={activeModule.id === "shopify-commerce" || activeModule.id === "frontend-engineering" ? 0.65 : 0.18}
                  strokeWidth="1.2"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SKILL_MODULES.map((mod) => {
                  const isActive = mod.id === activeModule.id;
                  const related = activeModule.connectedTo.includes(mod.id);

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveModuleId(mod.id)}
                      onMouseEnter={() => setActiveModuleId(mod.id)}
                      aria-pressed={isActive}
                      className={`group flex flex-col justify-between rounded-lg border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#54D9E8] bg-[#151C29]/95 shadow-lg shadow-[#4285FF]/10"
                          : related
                          ? "border-[#4285FF]/50 bg-[#0B1220]/90"
                          : "border-[#263244] bg-[#080B12]/75 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#54D9E8]">
                            {mod.code}
                          </span>
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              isActive
                                ? "bg-[#54D9E8]"
                                : related
                                ? "bg-[#4285FF]"
                                : "bg-[#263244]"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-display mt-3 text-lg font-bold text-[#F5F7FA]">
                          {mod.title}
                        </h3>
                        <p className="font-mono-tech mt-1 text-[11px] text-[#8995A7]">
                          {mod.layer}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {mod.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-[#263244] bg-[#080B12]/80 px-2 py-0.5 text-[11px] text-[#8995A7]"
                          >
                            {skill}
                          </span>
                        ))}
                        {mod.skills.length > 4 && (
                          <span className="font-mono-tech px-1.5 py-0.5 text-[11px] text-[#54D9E8]">
                            +{mod.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Module Inspection Panel */}
          <div className="lg:col-span-5">
            <div className="arch-surface flex h-full flex-col justify-between rounded-xl p-6">
              <div>
                <div className="flex items-center gap-2 text-[#54D9E8]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-xs tracking-[0.16em] uppercase">
                    {activeModule.code}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-[#F5F7FA]">
                  {activeModule.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8995A7]">
                  {activeModule.summary}
                </p>

                <div className="mt-6">
                  <p className="font-mono-tech mb-2.5 text-[11px] tracking-[0.16em] text-[#8995A7] uppercase">
                    Verified Capabilities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeModule.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#4285FF]/35 bg-[#080B12]/85 px-2.5 py-1 text-xs font-medium text-[#F5F7FA]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#263244] pt-4">
                  <p className="font-mono-tech mb-2 text-[11px] tracking-[0.16em] text-[#8995A7] uppercase">
                    Connected System Layers
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeModule.connectedTo.map((targetId) => {
                      const target = SKILL_MODULES.find((m) => m.id === targetId);
                      if (!target) return null;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => setActiveModuleId(target.id)}
                          className="font-mono-tech rounded border border-[#263244] bg-[#0B1220] px-2.5 py-1 text-[11px] text-[#54D9E8] transition-colors hover:border-[#54D9E8]"
                        >
                          ↔ {target.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#263244] pt-4">
                {activeModule.relatedServices.map((svcId) => {
                  const svc = SERVICES.find((s) => s.id === svcId);
                  if (!svc) return null;
                  return (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F7FA] hover:text-[#54D9E8]"
                    >
                      <span>{svc.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#54D9E8]" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Core 3 Disciplines Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {DISCIPLINES.map((d) => (
            <div
              key={d.index}
              className="arch-surface-quiet rounded-xl p-5 transition-colors hover:border-[#4285FF]/50"
            >
              <span className="font-mono-tech text-xs text-[#54D9E8]">{d.index}</span>
              <h3 className="font-display mt-2 text-lg font-semibold text-[#F5F7FA]">
                {d.title}
              </h3>
              <p className="mt-2 text-sm text-[#8995A7]">{d.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.tools.map((t) => (
                  <span
                    key={t}
                    className="font-mono-tech rounded border border-[#263244] px-2 py-0.5 text-[11px] text-[#8995A7]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Service Architecture Explorer (All 6 Verified Services) */}
        <div className="arch-surface mt-10 rounded-xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244] pb-4">
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                Service Specifications &amp; Delivery Workflows
              </h3>
            </div>
            <Link
              href="/services"
              className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#54D9E8] hover:underline"
            >
              <span>ALL 6 SERVICE PAGES</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Service Tabs */}
            <div
              role="tablist"
              aria-label="Service Specifications"
              className="flex flex-col gap-2 lg:col-span-5"
            >
              {SERVICES.map((svc) => {
                const selected = svc.id === activeService.id;
                return (
                  <button
                    key={svc.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-all ${
                      selected
                        ? "border-[#54D9E8] bg-[#151C29] text-[#F5F7FA]"
                        : "border-[#263244]/80 bg-[#080B12]/60 text-[#8995A7] hover:border-[#4285FF]/40 hover:text-[#F5F7FA]"
                    }`}
                  >
                    <div>
                      <span className="font-mono-tech mr-2.5 text-xs text-[#54D9E8]">
                        {svc.index}
                      </span>
                      <span className="font-display text-sm font-semibold">
                        {svc.title}
                      </span>
                    </div>
                    <span className="text-xs opacity-75">{svc.shortDesc}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Service Panel */}
            <div role="tabpanel" className="lg:col-span-7">
              <div className="rounded-lg border border-[#263244] bg-[#080B12]/70 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-2xl font-bold text-[#F5F7FA]">
                    {activeService.title}
                  </h4>
                  <span className="font-mono-tech text-xs text-[#54D9E8]">
                    SVC-{activeService.index}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8995A7]">
                  {activeService.summary}
                </p>

                <div className="mt-5">
                  <p className="font-mono-tech mb-2 text-[11px] tracking-[0.14em] text-[#8995A7] uppercase">
                    Key Deliverables
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeService.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-[#263244] bg-[#0B1220] px-2.5 py-1 text-xs text-[#F5F7FA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4-step workflow */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#263244] pt-5 sm:grid-cols-4">
                  {activeService.process.map((p) => (
                    <div key={p.step}>
                      <span className="font-mono-tech text-[10px] text-[#54D9E8]">
                        {p.step}
                      </span>
                      <p className="mt-0.5 text-xs font-semibold text-[#F5F7FA]">
                        {p.title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#263244] pt-4">
                  <Link
                    href={`/services/${activeService.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#54D9E8] hover:underline"
                  >
                    <span>Explore {activeService.title} Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    className="font-mono-tech text-xs text-[#F5F7FA] hover:text-[#54D9E8]"
                  >
                    INQUIRE →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
