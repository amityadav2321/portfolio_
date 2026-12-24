import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: `Project Not Found — ${PROFILE.name}` };

  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.solution,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-svh bg-obsidian bg-core-atmosphere pt-28 pb-24">
      <div
        className="pointer-events-none fixed inset-0 bg-architectural-grid opacity-30"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 max-w-5xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-accent-bright"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-10 border-b border-line pb-10">
          <Eyebrow index={project.index} label={project.accentLabel} />
          <h1 className="font-display-tight mt-5 text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.0] text-ink">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-secondary">
            {project.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tag key={tech} label={tech} tone="accent" />
            ))}
          </div>
        </header>

        <div className="mt-10 overflow-hidden rounded-[8px] border border-line bg-obsidian">
          {project.imageUrl ? (
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.imageUrl}
                alt={`${project.title} — ${project.subtitle}`}
                fill
                sizes="(max-width: 1024px) 94vw, 960px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <ProjectSchematic slug={project.slug} className="aspect-[16/6]" />
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-9 lg:col-span-8">
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Problem
              </h2>
              <p className="mt-3 text-base leading-[1.78] text-ink-secondary">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Solution & Purpose
              </h2>
              <p className="mt-3 text-base leading-[1.78] text-ink-secondary">
                {project.solution}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Key Capabilities
              </h2>
              <ul className="mt-4 space-y-3 border-t border-line pt-5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-ink">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.engineeringDecisions.length > 0 ? (
              <section>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Engineering Decisions
                </h2>
                <ul className="mt-4 space-y-3 border-t border-line pt-5">
                  {project.engineeringDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-3 text-sm text-ink-secondary"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-line bg-graphite/80 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright">
                Personal Contribution
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {project.contribution}
              </p>
              {project.accuracyNote ? (
                <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                  {project.accuracyNote}
                </p>
              ) : null}
            </div>

            {project.githubUrl || project.liveUrl ? (
              <div className="border border-line bg-graphite/80 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Links
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between border border-line-strong px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                    >
                      <span>
                        {project.githubBackendUrl
                          ? "Frontend Repository"
                          : "GitHub Repository"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.githubBackendUrl ? (
                    <a
                      href={project.githubBackendUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between border border-line-strong px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                    >
                      <span>Backend Repository</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between border border-line-strong px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="border border-line bg-graphite/80 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Source & Updates
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  Public repository and live demo links will be published on{" "}
                  <a
                    href="https://github.com/amityadav2321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-bright underline underline-offset-4 hover:text-ink"
                  >
                    GitHub
                  </a>
                  .
                </p>
              </div>
            )}
          </aside>
        </div>

        {/* Next / Previous case study navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col gap-1 border border-line bg-obsidian/70 p-6 transition-colors hover:border-line-accent hover:bg-graphite/80"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Previous
            </span>
            <span className="font-display text-2xl font-medium text-ink group-hover:text-accent-bright">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end gap-1 border border-line bg-obsidian/70 p-6 text-right transition-colors hover:border-line-accent hover:bg-graphite/80"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Next
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl font-medium text-ink group-hover:text-accent-bright">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
