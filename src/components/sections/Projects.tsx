"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/data/projects";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setActiveProject } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";
import type { ProjectItem, ProjectSculptureId } from "@/types/portfolio";

const ProjectGalleryCanvas = dynamic(
  () => import("@/scene/gallery/ProjectGalleryCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[460px] w-full items-center justify-center border border-line bg-obsidian/65 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted lg:h-[520px]">
        Loading Exhibit Space...
      </div>
    ),
  }
);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const webglSupported = useWebGLSupport();
  const [selectedSlug, setSelectedSlug] = useState<ProjectSculptureId>(
    PROJECTS[0].slug
  );
  const [hoveredSlug, setHoveredSlug] = useState<ProjectSculptureId | null>(null);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [inView, setInView] = useState(false);

  const displayedSlug = hoveredSlug ?? selectedSlug;
  const activeProject =
    PROJECTS.find((p) => p.slug === displayedSlug) ?? PROJECTS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px 120px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setActiveProject(displayedSlug);
  }, [displayedSlug]);

  const handleOpenProject = (project: ProjectItem) => {
    setSelectedSlug(project.slug);
    proceduralAudio.playChime(523.25, 0.05);
    setDrawerProject(project);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative flex min-h-svh flex-col justify-center border-t border-line/70 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(85% 75% at 50% 50%, rgba(3,5,10,0.68) 0%, rgba(3,5,10,0.34) 70%, rgba(3,5,10,0.12) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index="05" label="Immersive Project Space" />
            <h2
              id="projects-heading"
              className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
            >
              Selected Exhibits
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Focus project exhibit"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECTS.map((project) => {
              const isSelected = displayedSlug === project.slug;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedSlug(project.slug);
                    proceduralAudio.playChime(440, 0.04);
                  }}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm transition-colors",
                    isSelected
                      ? "border-line-accent bg-accent/20 text-ink"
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
        </div>

        {/* Desktop: Shared Floating 3D Exhibit Gallery (4 tilted physical cards in space) */}
        {webglSupported ? (
          <div className="mt-10 hidden md:block">
            <ProjectGalleryCanvas
              selectedSlug={selectedSlug}
              onHoverChange={setHoveredSlug}
              onSelect={handleOpenProject}
              active={inView}
            />
          </div>
        ) : null}

        {/* Mobile / Non-WebGL Fallback: Deliberately designed spatial exhibit cards */}
        <div
          className={cn(
            "mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2",
            webglSupported ? "md:hidden" : "grid"
          )}
        >
          {PROJECTS.map((project) => {
            const isSelected = displayedSlug === project.slug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => handleOpenProject(project)}
                className={cn(
                  "flex flex-col items-start border p-5 text-left backdrop-blur-sm transition-colors",
                  isSelected
                    ? "border-line-accent bg-graphite/88"
                    : "border-line bg-obsidian/74 hover:border-line-strong"
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright">
                    {project.index} / {project.accentLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-accent-bright" aria-hidden="true" />
                </div>
                <span className="font-display mt-3 text-2xl font-medium text-ink">
                  {project.title}
                </span>
                <span className="mt-1 text-xs text-ink-secondary">
                  {project.subtitle}
                </span>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Tap to Explore →
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Project Quick-Read Strip below the 3D Gallery */}
        <article className="mt-6 grid grid-cols-1 gap-6 border border-line bg-obsidian/78 p-6 backdrop-blur-md lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="text-accent-bright">
                {activeProject.index} / {activeProject.accentLabel}
              </span>
              <span className="text-accent-violet">{activeProject.status}</span>
            </div>
            <h3 className="font-display-tight mt-2 text-2xl font-medium text-ink sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              {activeProject.solution}
            </p>
            {activeProject.accuracyNote ? (
              <p className="mt-2.5 border-l border-accent-violet/70 pl-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
                {activeProject.accuracyNote}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-1.5 lg:justify-end">
              {activeProject.stack.slice(0, 6).map((tech) => (
                <Tag key={tech} label={tech} tone="accent" />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenProject(activeProject)}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-medium tracking-[0.04em] text-obsidian transition-colors hover:bg-accent-bright"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Explore Project</span>
              </button>
              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/15"
              >
                <span>Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </div>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
