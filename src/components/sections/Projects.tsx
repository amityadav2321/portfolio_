"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
} from "lucide-react";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setActiveProject } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";
import type { ProjectItem, ProjectSculptureId } from "@/types/portfolio";

/**
 * CHAMBER 04 — FULL-VIEWPORT LIVING PROJECT WORLDS
 * Zero opaque cards covering the 3D stage. Minimal edge-anchored HUD lets
 * KnowledgeOS, DevPilot, Connectify, and Callnix command the entire viewport.
 */
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<ProjectSculptureId>(
    PROJECTS[0].slug
  );
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [sectionInView, setSectionInView] = useState(false);

  const selectedIndex = PROJECTS.findIndex((p) => p.slug === selectedSlug);
  const activeProject = PROJECTS[selectedIndex] ?? PROJECTS[0];

  const selectByIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + PROJECTS.length) % PROJECTS.length;
    setSelectedSlug(PROJECTS[wrapped].slug);
    proceduralAudio.playChime(440 + wrapped * 72, 0.045);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { rootMargin: "-15% 0px -15% 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setActiveProject(null);
    };
  }, []);

  useEffect(() => {
    setActiveProject(selectedSlug);
  }, [selectedSlug]);

  useEffect(() => {
    if (!sectionInView) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || drawerProject) return;
      if (event.key === "ArrowRight") {
        setSelectedSlug((prev) => {
          const idx = PROJECTS.findIndex((p) => p.slug === prev);
          return PROJECTS[(idx + 1) % PROJECTS.length].slug;
        });
      } else if (event.key === "ArrowLeft") {
        setSelectedSlug((prev) => {
          const idx = PROJECTS.findIndex((p) => p.slug === prev);
          return PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].slug;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sectionInView, drawerProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative flex min-h-svh flex-col justify-between py-24 sm:py-28"
    >
      {/* Edge scrim ONLY along left & bottom so living 3D project chamber dominates */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,6,11,0.78) 0%, rgba(4,6,11,0.34) 36%, rgba(4,6,11,0.0) 68%), linear-gradient(0deg, rgba(4,6,11,0.72) 0%, rgba(4,6,11,0.0) 42%)",
        }}
      />

      {/* Top minimal chamber switcher bar */}
      <div className="editorial-container relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <Eyebrow index="04" label="Chamber — Living Projects" />
          <h2 id="projects-heading" className="sr-only">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Switch living project chamber"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.slug === selectedSlug;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectByIndex(idx)}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm transition-colors",
                    isSelected
                      ? "border-line-accent bg-accent/22 text-ink"
                      : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
                  )}
                >
                  <span className="mr-1.5 text-accent-bright">
                    {project.index}
                  </span>
                  {project.title}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => selectByIndex(selectedIndex - 1)}
              aria-label="Previous project chamber"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-obsidian/55 text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectByIndex(selectedIndex + 1)}
              aria-label="Next project chamber"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-obsidian/55 text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-left minimal editorial HUD — ~70% of 3D world completely unobstructed */}
      <div className="editorial-container relative z-10 mt-auto pt-36 sm:pt-48">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.slug}
            role="tabpanel"
            aria-label={`${activeProject.title} chamber overview`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="text-accent-bright">
                {activeProject.index} / {activeProject.accentLabel}
              </span>
              <span className="text-ink-muted">{activeProject.status}</span>
            </div>

            <h3
              className="font-display-tight mt-3 text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[0.98] text-ink"
              style={{ textShadow: "0 10px 36px rgba(0,0,0,0.75)" }}
            >
              {activeProject.title}
            </h3>

            <p className="mt-2 text-sm text-ink-secondary">
              {activeProject.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink/90">
              {activeProject.solution}
            </p>

            {activeProject.accuracyNote ? (
              <p className="mt-3 border-l border-accent/70 pl-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
                {activeProject.accuracyNote}
              </p>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.slice(0, 6).map((tech) => (
                <Tag
                  key={tech}
                  label={tech}
                  tone="accent"
                  className="bg-obsidian/65 backdrop-blur-sm"
                />
              ))}
              {activeProject.stack.length > 6 ? (
                <Tag
                  label={`+${activeProject.stack.length - 6}`}
                  className="bg-obsidian/65 backdrop-blur-sm"
                />
              ) : null}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerProject(activeProject)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-xs font-medium tracking-[0.04em] text-obsidian transition-colors hover:bg-accent-bright"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Case Study</span>
              </button>

              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-obsidian/55 px-5 text-xs font-medium text-ink backdrop-blur-sm transition-colors hover:border-line-accent hover:bg-accent/15"
              >
                <span>Full Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
