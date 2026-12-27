"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GitBranch,
  Globe,
  Lock,
  Search,
  Star,
  X,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { REPOSITORIES } from "@/data/repos";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import type { RepoCategory } from "@/types/portfolio";

const CATEGORY_TABS: Array<"All" | RepoCategory> = [
  "All",
  "Featured",
  "Full-Stack",
  "Backend",
  "Frontend",
  "Practice",
];

const LANGUAGE_DOTS: Record<string, string> = {
  TypeScript: "bg-blue-400",
  JavaScript: "bg-amber-300",
  Python: "bg-cyan-400",
  Java: "bg-orange-400",
  HTML: "bg-violet-400",
  CSS: "bg-sky-300",
  "Jupyter Notebook": "bg-teal-300",
};

const INITIAL_DESKTOP_VISIBLE = 9;

export function Repositories() {
  const reducedMotion = useReducedMotion();
  const [category, setCategory] = useState<"All" | RepoCategory>("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const isFiltering = category !== "All" || query.trim().length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REPOSITORIES.filter((repo) => {
      if (category !== "All" && repo.category !== category) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        (repo.language ?? "").toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const publicCount = useMemo(
    () => REPOSITORIES.filter((r) => !r.isPrivate).length,
    []
  );
  const privateCount = REPOSITORIES.length - publicCount;

  const displayed =
    expanded || isFiltering ? filtered : filtered.slice(0, INITIAL_DESKTOP_VISIBLE);
  const hasMore = !isFiltering && filtered.length > INITIAL_DESKTOP_VISIBLE;

  return (
    <section
      id="repos"
      aria-labelledby="repos-heading"
      className="relative border-t border-line/70 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        data-scrim="radial"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 40%, rgba(3,5,10,0.86) 0%, rgba(3,5,10,0.52) 70%, rgba(3,5,10,0.16) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Heading + Summary */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow label="Code Archive — GitHub" />
            <h2
              id="repos-heading"
              className="font-display-tight mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
            >
              All Repositories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
              Every project repository with direct GitHub links for public work
              {privateCount > 0
                ? " — private repositories show details only without external links."
                : "."}
            </p>
            <a
              href="https://github.com/amityadav2321?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/65 px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter repositories by category"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? REPOSITORIES.length
                  : REPOSITORIES.filter((r) => r.category === tab).length;
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm transition-colors",
                    active
                      ? "border-line-accent bg-accent/20 text-ink"
                      : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
                  )}
                >
                  {tab}{" "}
                  <span className={active ? "text-accent-bright" : "text-ink-muted"}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repo or language..."
              aria-label="Search repositories"
              className="h-9 w-full rounded-full border border-line-strong bg-obsidian/75 pr-9 pl-9 font-mono text-xs text-ink placeholder:text-ink-muted backdrop-blur-sm focus:border-line-accent focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Repository Grid */}
        {displayed.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((repo, idx) => {
              const dotClass =
                LANGUAGE_DOTS[repo.language ?? ""] ?? "bg-slate-400";
              const isPrivate = Boolean(repo.isPrivate || !repo.url);

              return (
                <motion.article
                  key={repo.name}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min((idx % 6) * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-[8px] border bg-[#060a14]/86 p-5 backdrop-blur-sm transition-colors duration-200",
                    isPrivate
                      ? "border-amber-400/25 hover:border-amber-400/45"
                      : "border-line hover:border-line-accent"
                  )}
                >
                  {/* Subtle top hover hairline */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                      isPrivate ? "bg-amber-400/70" : "bg-accent-bright"
                    )}
                  />

                  <div>
                    {/* Header: icon + name + visibility badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {isPrivate ? (
                          <Lock
                            className="h-4 w-4 shrink-0 text-amber-300"
                            aria-hidden="true"
                          />
                        ) : (
                          <GitBranch
                            className="h-4 w-4 shrink-0 text-accent-bright"
                            aria-hidden="true"
                          />
                        )}
                        <h3 className="truncate font-display text-base font-medium text-ink">
                          {repo.name}
                        </h3>
                      </div>

                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]",
                          isPrivate
                            ? "border-amber-400/40 bg-amber-500/10 text-amber-200"
                            : "border-line-accent/40 bg-accent/10 text-accent-bright"
                        )}
                      >
                        {isPrivate ? "Private" : "Public"}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                      {repo.description}
                    </p>
                  </div>

                  {/* Footer: language + year + optional Live & direct Repo links (NEVER for private repos) */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/80 pt-3.5">
                    <div className="flex items-center gap-3 font-mono text-[10px] text-ink-muted">
                      {repo.language ? (
                        <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                          <span
                            className={cn("h-2 w-2 rounded-full", dotClass)}
                            aria-hidden="true"
                          />
                          <span>{repo.language}</span>
                        </span>
                      ) : null}
                      <span>{repo.year}</span>
                      {repo.stars ? (
                        <span className="inline-flex items-center gap-1 text-ink-secondary">
                          <Star className="h-3 w-3 text-amber-300" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      ) : null}
                    </div>

                    {isPrivate ? (
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                        Details only
                      </span>
                    ) : (
                      <div className="flex shrink-0 items-center gap-3">
                        {repo.liveUrl ? (
                          <a
                            href={repo.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${repo.name}`}
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink"
                          >
                            <Globe className="h-3 w-3" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        ) : null}
                        {repo.url ? (
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${repo.name} repository on GitHub`}
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-bright transition-colors hover:text-ink"
                          >
                            <span>Repo</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 rounded-[8px] border border-line bg-obsidian/70 px-6 py-10 text-center font-mono text-xs text-ink-muted">
            No repositories match &ldquo;{query}&rdquo;.
          </div>
        )}

        {/* Show All / Show Fewer Toggle */}
        {hasMore ? (
          <div className="mt-8 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-accent bg-accent/14 px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-accent/24"
            >
              <span>
                {expanded
                  ? "Show Fewer Repositories"
                  : `Show All ${filtered.length} Repositories (+${filtered.length - INITIAL_DESKTOP_VISIBLE})`}
              </span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
