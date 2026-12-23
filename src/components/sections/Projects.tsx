"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Maximize2 } from "lucide-react";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";
import { setActiveProject } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";
import type { ProjectItem, ProjectSculptureId } from "@/types/portfolio";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<ProjectSculptureId>(PROJECTS[0].slug);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [sectionInView, setSectionInView] = useState(false);

  const activeProject =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  // Switch the live background 3D stage to the active project sculpture
  // only while the user is exploring the Projects section.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSectionInView(entry.isIntersecting);
      },
      { rootMargin: "-15% 0px -15% 0px", threshold: 0.12 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setActiveProject(null);
    };
  }, []);

  useEffect(() => {
    setActiveProject(sectionInView ? selectedSlug : null);
  }, [sectionInView, selectedSlug]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-projects-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-line bg-obsidian/74 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div data-projects-reveal>
              <Eyebrow index="04" label="Selected Work" />
            </div>
            <h2
              id="projects-heading"
              data-projects-reveal
              className="font-display-tight mt-5 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
            >
              Featured Projects
            </h2>
          </div>

          <p
            data-projects-reveal
            className="max-w-md text-sm text-ink-secondary"
          >
            Select a project to morph the 3D stage sculpture and inspect its
            architecture, contribution scope, and engineering breakdown.
          </p>
        </div>

        {/* Asymmetric editorial Split Stage (not identical generic card grids) */}
        <div
          data-projects-reveal
          className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left column: Numbered interactive project index */}
          <div
            role="tablist"
            aria-label="Featured engineering projects"
            className="border-t border-line lg:col-span-5"
          >
            {PROJECTS.map((project) => {
              const isSelected = project.slug === selectedSlug;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedSlug(project.slug)}
                  onFocus={() => setSelectedSlug(project.slug)}
                  onClick={() => setSelectedSlug(project.slug)}
                  className={cn(
                    "group relative flex w-full items-center justify-between border-b border-line py-7 text-left transition-colors",
                    isSelected
                      ? "bg-white/[0.025] px-4 -mx-4 w-[calc(100%+2rem)]"
                      : "hover:text-ink"
                  )}
                >
                  {/* Active vertical electric-blue accent rail */}
                  <span
                    className={cn(
                      "absolute inset-y-4 left-0 w-[2px] bg-accent transition-opacity duration-200",
                      isSelected ? "opacity-100" : "opacity-0"
                    )}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline gap-5">
                    <span
                      className={cn(
                        "font-mono text-xs tracking-[0.14em] transition-colors",
                        isSelected ? "text-accent-bright" : "text-ink-muted"
                      )}
                    >
                      {project.index}
                    </span>
                    <div>
                      <span
                        className={cn(
                          "block font-display text-2xl font-medium tracking-[-0.02em] transition-colors sm:text-3xl",
                          isSelected
                            ? "text-ink"
                            : "text-ink-secondary group-hover:text-ink"
                        )}
                      >
                        {project.title}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        {project.accentLabel}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={cn(
                      "h-4.5 w-4.5 shrink-0 transition-all duration-200",
                      isSelected
                        ? "translate-x-0 text-accent-bright opacity-100"
                        : "-translate-x-1 text-ink-muted opacity-40 group-hover:translate-x-0 group-hover:opacity-100"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right column: Dynamic editorial dossier panel (sticky on desktop) */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.slug}
                  role="tabpanel"
                  aria-label={`${activeProject.title} project dossier`}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="border border-line bg-obsidian/90 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-bright">
                      {activeProject.index} / {activeProject.accentLabel}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {activeProject.status}
                    </span>
                  </div>

                  <h3 className="font-display-tight mt-4 text-3xl font-medium text-ink sm:text-4xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {activeProject.subtitle}
                  </p>

                  <div className="mt-6">
                    <ProjectSchematic slug={activeProject.slug} />
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-ink-secondary">
                    {activeProject.solution}
                  </p>

                  <div className="mt-5 border-l-2 border-accent/70 pl-4">
                    <p className="text-sm text-ink">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Contribution ·{" "}
                      </span>
                      {activeProject.contribution}
                    </p>
                    {activeProject.accuracyNote ? (
                      <p className="mt-1 font-mono text-[11px] text-ink-muted">
                        {activeProject.accuracyNote}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <Tag key={tech} label={tech} tone="accent" />
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                    <button
                      type="button"
                      onClick={() => setDrawerProject(activeProject)}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-medium tracking-[0.04em] text-obsidian transition-colors hover:bg-accent-bright"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Case Study</span>
                    </button>

                    <Link
                      href={`/projects/${activeProject.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                    >
                      <span>Full Page</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {activeProject.githubUrl ? (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
