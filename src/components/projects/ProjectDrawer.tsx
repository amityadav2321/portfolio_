"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { Tag } from "@/components/ui/Tag";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function subscribeNoop() {
  return () => {};
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!project) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-[120] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close case study drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/78 backdrop-blur-sm"
          />

          {/* Slide-over editorial sheet */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full max-h-svh w-full max-w-2xl flex-col overflow-y-auto overscroll-contain touch-pan-y border-l border-line bg-graphite px-6 py-8 sm:px-10"
          >
            <div className="flex items-center justify-between border-b border-line pb-5">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-accent-bright">{project.index}</span>
                <span className="text-ink-muted">{project.accentLabel}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-line-strong text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7">
              <h3
                id="drawer-project-title"
                className="font-display-tight text-3xl font-medium text-ink sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">{project.subtitle}</p>
            </div>

            <div className="mt-6 shrink-0 overflow-hidden rounded-[6px] border border-line bg-obsidian">
              {project.imageUrl ? (
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} — ${project.subtitle}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 600px"
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                <ProjectSchematic slug={project.slug} />
              )}
            </div>

            <div className="mt-8 space-y-7 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Problem
                </h4>
                <p className="mt-2 text-ink-secondary">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Solution
                </h4>
                <p className="mt-2 text-ink-secondary">{project.solution}</p>
              </div>

              <div className="rounded-[2px] border border-line bg-obsidian/70 p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright">
                  Personal Contribution
                </h4>
                <p className="mt-2 text-ink">{project.contribution}</p>
                {project.accuracyNote ? (
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">
                    {project.accuracyNote}
                  </p>
                ) : null}
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Key Capabilities
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-ink-secondary">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.engineeringDecisions.length > 0 ? (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Engineering Decisions
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.engineeringDecisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5 text-ink-secondary">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Stack & Focus
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Tag key={tech} label={tech} tone="accent" />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-medium tracking-[0.04em] text-obsidian transition-colors hover:bg-accent-bright"
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                >
                  <span>{project.githubBackendUrl ? "Frontend Repo" : "GitHub"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {project.githubBackendUrl ? (
                <a
                  href={project.githubBackendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                >
                  <span>Backend Repo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
