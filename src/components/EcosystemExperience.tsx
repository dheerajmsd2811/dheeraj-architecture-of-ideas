"use client";

import { useCallback, useEffect, useState } from "react";
import { CHAPTERS } from "@/data/chapters";
import { SystemCanvas } from "@/components/SystemCanvas";
import { TopBar } from "@/components/TopBar";
import { SystemMap } from "@/components/SystemMap";
import { CoreAssistant } from "@/components/CoreAssistant";
import { ChapterSignal } from "@/components/chapters/ChapterSignal";
import { ChapterBlueprint } from "@/components/chapters/ChapterBlueprint";
import { ChapterEngine } from "@/components/chapters/ChapterEngine";
import { ChapterBuild } from "@/components/chapters/ChapterBuild";
import { ChapterPipeline } from "@/components/chapters/ChapterPipeline";
import { ChapterKnowledge } from "@/components/chapters/ChapterKnowledge";
import { ChapterLiveSystem } from "@/components/chapters/ChapterLiveSystem";
import { ChapterDocumentation } from "@/components/chapters/ChapterDocumentation";
import { ChapterNextBuild } from "@/components/chapters/ChapterNextBuild";
import { Bot } from "lucide-react";

export function EcosystemExperience() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [coreOpen, setCoreOpen] = useState(false);

  const activeChapterIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );

  // Track continuous scroll progress & active chapter cleanly without blocking native scroll
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(pct);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // Observe chapters to update System Map + URL hash subtly
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveChapterId(id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navigateToChapter = useCallback((chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    setActiveChapterId(chapterId);
    window.history.replaceState(null, "", `#${chapterId}`);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Persistent Continuous Visual Foundation */}
      <SystemCanvas
        scrollProgress={scrollProgress}
        activeChapterIndex={activeChapterIndex}
      />

      {/* Minimal Identity & Quick Routes */}
      <TopBar
        activeChapterId={activeChapterId}
        onOpenCore={() => setCoreOpen(true)}
      />

      {/* Unique Navigation — Persistent System Map */}
      <SystemMap
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onNavigate={navigateToChapter}
      />

      {/* Continuous 9-Chapter Narrative World */}
      <main id="main-content" className="relative z-10">
        <ChapterSignal onNavigate={navigateToChapter} />
        <ChapterBlueprint />
        <ChapterEngine />
        <ChapterBuild />
        <ChapterPipeline />
        <ChapterKnowledge />
        <ChapterLiveSystem />
        <ChapterDocumentation />
        <ChapterNextBuild
          onNavigate={navigateToChapter}
          onOpenCore={() => setCoreOpen(true)}
        />
      </main>

      {/* Non-blocking CORE floating launcher when closed */}
      {!coreOpen && (
        <button
          type="button"
          onClick={() => setCoreOpen(true)}
          aria-label="Open CORE AI System Companion"
          className="arch-surface fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#F5F7FA] shadow-xl shadow-black/50 transition-all hover:border-[#54D9E8] hover:text-[#54D9E8] sm:right-6 sm:bottom-6"
        >
          <Bot className="h-4 w-4 text-[#54D9E8]" aria-hidden="true" />
          <span className="font-mono-tech tracking-wider">ASK CORE</span>
        </button>
      )}

      {/* CORE AI Assistant Drawer */}
      <CoreAssistant open={coreOpen} onClose={() => setCoreOpen(false)} />
    </div>
  );
}
