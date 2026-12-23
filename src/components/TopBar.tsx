"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/profile";
import { CHAPTERS } from "@/data/chapters";
import { Bot, ArrowUpRight } from "lucide-react";

interface TopBarProps {
  activeChapterId?: string;
  onOpenCore?: () => void;
}

/**
 * Minimal persistent architectural identity strip.
 * Keeps focus on the continuous narrative while offering clear routes
 * (/portfolio, /services, /blog, /contact) and instant access to CORE.
 */
export function TopBar({ activeChapterId = "signal", onOpenCore }: TopBarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#263244]/55 bg-[#080B12]/72 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Identity */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Dheeraj Kumar — Developer Ecosystem Home"
            className="group flex items-center gap-2.5 text-[#F5F7FA]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#263244] bg-[#0B1220] transition-colors group-hover:border-[#4285FF]">
              <svg viewBox="0 0 32 32" className="h-4 w-4" aria-hidden="true">
                <rect x="7" y="6" width="3.5" height="20" fill="#4285FF" />
                <path
                  d="M14 7.5A8.5 8.5 0 0 1 14 24.5"
                  fill="none"
                  stroke="#F5F7FA"
                  strokeWidth="3"
                />
                <circle cx="16" cy="16" r="2" fill="#54D9E8" />
              </svg>
            </span>
            <div className="leading-none">
              <span className="font-display block text-sm font-bold tracking-[0.14em] text-[#F5F7FA]">
                {PROFILE.brandName}
              </span>
              <span className="font-mono-tech hidden text-[10px] tracking-[0.16em] text-[#8995A7] sm:block">
                {PROFILE.ecosystemLabel}
              </span>
            </div>
          </Link>

          {isHome && (
            <div className="hidden items-center gap-2 border-l border-[#263244] pl-4 md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#54D9E8]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#8995A7] uppercase">
                {activeChapter.number} // {activeChapter.slug}
              </span>
            </div>
          )}
        </div>

        {/* Route Links + CORE Trigger */}
        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Primary routes" className="hidden items-center gap-5 md:flex">
            {navLinks.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? "text-[#54D9E8]"
                      : "text-[#8995A7] hover:text-[#F5F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {onOpenCore && (
            <button
              type="button"
              onClick={onOpenCore}
              aria-label="Open CORE AI System Companion"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#263244] bg-[#0B1220]/90 px-3 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#54D9E8]/60 hover:text-[#54D9E8]"
            >
              <Bot className="h-3.5 w-3.5 text-[#54D9E8]" aria-hidden="true" />
              <span className="font-mono-tech tracking-wider">CORE</span>
            </button>
          )}

          <Link
            href={isHome ? "#next-build" : "/contact"}
            className="hidden items-center gap-1 rounded-full bg-[#4285FF] px-3.5 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:bg-[#54D9E8] hover:text-[#080B12] sm:inline-flex"
          >
            <span>Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
