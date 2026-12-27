"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setActiveProject } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface AccentTheme {
  glow: string;
  border: string;
  text: string;
  badge: string;
  ring: string;
}

const ACCENT_THEMES: AccentTheme[] = [
  {
    glow: "rgba(45, 212, 191, 0.28)",
    border: "rgba(94, 234, 212, 0.52)",
    text: "text-teal-200",
    badge: "border-teal-300/45 text-teal-100 bg-obsidian/75",
    ring: "border-teal-300/35 text-teal-200 group-hover:bg-teal-400/20",
  },
  {
    glow: "rgba(99, 102, 241, 0.34)",
    border: "rgba(96, 165, 250, 0.62)",
    text: "text-blue-200",
    badge: "border-blue-300/45 text-blue-100 bg-obsidian/75",
    ring: "border-blue-300/35 text-blue-200 group-hover:bg-blue-400/20",
  },
  {
    glow: "rgba(139, 123, 255, 0.34)",
    border: "rgba(139, 123, 255, 0.62)",
    text: "text-indigo-200",
    badge: "border-indigo-300/45 text-indigo-100 bg-obsidian/75",
    ring: "border-indigo-300/35 text-indigo-200 group-hover:bg-indigo-400/20",
  },
  {
    glow: "rgba(56, 189, 248, 0.3)",
    border: "rgba(56, 189, 248, 0.58)",
    text: "text-sky-200",
    badge: "border-sky-300/45 text-sky-100 bg-obsidian/75",
    ring: "border-sky-300/35 text-sky-200 group-hover:bg-sky-400/20",
  },
];

// Deterministic pseudo-random helper so floating angles & drift feel organic
// with zero SSR/client hydration mismatch, scaling to ANY number of projects.
function seeded(index: number, salt: number): number {
  const x = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface FloatProfile {
  rotateY: number;
  rotateX: number;
  rotateZ: number;
  offsetY: number;
  depthFactor: number;
  duration: string;
  delay: string;
  theme: AccentTheme;
}

function getFloatProfile(index: number, total: number): FloatProfile {
  const theme = ACCENT_THEMES[index % ACCENT_THEMES.length];

  // For the iconic 4-project orbital centerpiece, angle each frame inward toward the pedestal
  if (total === 4) {
    const orbital: Array<[number, number, number, number]> = [
      [13, 3.5, -0.7, -6],   // Top-left (01 KnowledgeOS)
      [-13, 3.5, 0.7, 6],    // Top-right (02 DevPilot)
      [12, -3, 0.6, 10],     // Bottom-left (03 Connectify)
      [-12, -3, -0.6, -4],   // Bottom-right (04 CallNix)
    ];
    const [rotateY, rotateX, rotateZ, offsetY] = orbital[index];
    return {
      rotateY,
      rotateX,
      rotateZ,
      offsetY,
      depthFactor: (seeded(index, 4) - 0.5) * 14,
      duration: `${(6.0 + seeded(index, 5) * 2.4).toFixed(2)}s`,
      delay: `${(-seeded(index, 6) * 4.5).toFixed(2)}s`,
      theme,
    };
  }

  // For ANY other count (1, 2, 3, 5, 6, 8, 12+...), generate organic balanced 3D drift
  const sideSign = index % 2 === 0 ? 1 : -1;
  const rotateY = sideSign * (7 + seeded(index, 1) * 7);
  const rotateX = (seeded(index, 2) - 0.5) * 6;
  const rotateZ = (seeded(index, 3) - 0.5) * 2.4;
  const offsetY = Math.round((seeded(index, 7) - 0.5) * 34);

  return {
    rotateY,
    rotateX,
    rotateZ,
    offsetY,
    depthFactor: (seeded(index, 4) - 0.5) * 16,
    duration: `${(5.8 + seeded(index, 5) * 3.2).toFixed(2)}s`,
    delay: `${(-seeded(index, 6) * 5.0).toFixed(2)}s`,
    theme,
  };
}

function CenterMonument({
  parallax,
  compact = false,
}: {
  parallax: { x: number; y: number };
  compact?: boolean;
}) {
  return (
    <div className="pointer-events-none flex flex-col items-center justify-center text-center">
      <p className="font-mono text-xs uppercase tracking-[0.5em] text-ink/90">
        Featured
      </p>
      <h2
        id={compact ? "projects-heading-compact" : "projects-heading"}
        className={cn(
          "font-display-tight mt-2 bg-gradient-to-b from-white via-slate-100 to-blue-300 bg-clip-text font-bold italic leading-none tracking-[0.04em] text-transparent drop-shadow-[0_0_32px_rgba(47,123,255,0.45)]",
          compact
            ? "text-[clamp(2.6rem,7vw,4.5rem)]"
            : "text-[clamp(2.35rem,3.3vw,3.55rem)]"
        )}
      >
        PROJECTS
      </h2>
      <p className="mt-2.5 text-lg font-medium tracking-[0.01em] text-sky-100/90">
        Beyond the Code.
      </p>

      <span
        className="mt-3 block h-2.5 w-2.5 rotate-45 bg-sky-300 shadow-[0_0_16px_rgba(100,165,255,0.95)]"
        aria-hidden="true"
      />

      {!compact ? (
        <>
          <div
            className="relative mt-9 flex h-24 w-24 items-center justify-center"
            style={{
              transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 8}px, 0)`,
              transition: "transform 180ms ease-out",
            }}
          >
            <svg
              viewBox="0 0 120 120"
              className="h-24 w-24 drop-shadow-[0_0_24px_rgba(47,123,255,0.75)]"
              fill="none"
            >
              <polygon
                points="60,12 104,36 60,60 16,36"
                fill="rgba(100,165,255,0.22)"
                stroke="#8ec5ff"
                strokeWidth="1.6"
              />
              <polygon
                points="16,36 60,60 60,108 16,84"
                fill="rgba(47,123,255,0.16)"
                stroke="#5da8ff"
                strokeWidth="1.5"
              />
              <polygon
                points="104,36 60,60 60,108 104,84"
                fill="rgba(139,123,255,0.2)"
                stroke="#8b7bff"
                strokeWidth="1.5"
              />
              <line x1="60" y1="60" x2="60" y2="108" stroke="#dcebff" strokeWidth="1.4" />
            </svg>
          </div>

          <div className="relative -mt-3 flex flex-col items-center">
            <div
              className="h-9 w-48 rounded-[50%] border border-sky-300/75"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(100,165,255,0.68) 0%, rgba(47,123,255,0.22) 55%, transparent 75%)",
                boxShadow:
                  "0 0 42px rgba(47,123,255,0.75), inset 0 0 22px rgba(210,235,255,0.85)",
              }}
            />
            <div className="mt-1 h-24 w-20 bg-gradient-to-b from-blue-500/45 via-blue-500/12 to-transparent blur-md" />
          </div>
        </>
      ) : null}
    </div>
  );
}

function ProjectExhibitCard({
  project,
  profile,
  isHovered,
  parallax,
  className,
  onHover,
  onOpen,
}: {
  project: ProjectItem;
  profile: FloatProfile;
  isHovered: boolean;
  parallax: { x: number; y: number };
  className?: string;
  onHover: (slug: string | null) => void;
  onOpen: (project: ProjectItem) => void;
}) {
  const floatStyle = {
    "--float-duration": profile.duration,
    "--float-delay": profile.delay,
    marginTop: undefined,
  } as CSSProperties;

  return (
    <button
      type="button"
      onMouseEnter={() => {
        onHover(project.slug);
        setActiveProject(project.slug);
      }}
      onMouseLeave={() => onHover(null)}
      onFocus={() => {
        onHover(project.slug);
        setActiveProject(project.slug);
      }}
      onBlur={() => onHover(null)}
      onClick={() => onOpen(project)}
      aria-label={`Explore ${project.title} — ${project.subtitle}`}
      className={cn(
        "group relative w-full text-left focus-visible:outline-none",
        className
      )}
    >
      <div
        className="animate-project-float"
        style={floatStyle}
      >
        <div
          className="relative overflow-hidden rounded-[16px] border bg-[#060a14]/94 transition-all duration-300 ease-out"
          style={{
            borderColor: isHovered ? "#93c5fd" : profile.theme.border,
            boxShadow: isHovered
              ? `0 28px 80px -10px ${profile.theme.glow}, 0 0 38px ${profile.theme.glow}`
              : `0 18px 48px -18px ${profile.theme.glow}`,
            transform: isHovered
              ? `perspective(1500px) translateZ(38px) scale(1.055) rotateY(${parallax.x * 4}deg) rotateX(${-parallax.y * 3}deg)`
              : `perspective(1500px) translate3d(${parallax.x * -profile.depthFactor * 0.3}px, ${profile.offsetY + parallax.y * -4}px, 0) rotateY(${profile.rotateY}deg) rotateX(${profile.rotateX}deg) rotateZ(${profile.rotateZ}deg)`,
          }}
        >
          {/* Crystal-clear HD 16:9 project screenshot / fallback schematic */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050914]">
            {project.imageUrl ? (
              <Image
                src={project.imageUrl}
                alt={`${project.title} — ${project.subtitle}`}
                fill
                sizes="(max-width: 768px) 94vw, (max-width: 1200px) 46vw, 40vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
              />
            ) : (
              <ProjectSchematic slug={project.slug} className="h-full border-0" />
            )}

            <div
              className={cn(
                "absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md transition-all duration-200",
                profile.theme.badge,
                isHovered
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-1 opacity-0 group-focus-visible:opacity-100"
              )}
            >
              <span>Explore Project</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </div>
          </div>

          {/* Uniform sleek exhibit bar — works cleanly for ANY future project */}
          <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#070c18]/96 px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex min-w-0 items-baseline gap-3">
              <span className={cn("font-mono text-xs font-medium", profile.theme.text)}>
                {project.index}
              </span>
              <div className="min-w-0">
                <span className="block truncate font-display text-base font-medium leading-tight text-white">
                  {project.title}
                </span>
                <span className="line-clamp-2 text-[11px] leading-snug text-ink-secondary">
                  {project.subtitle}
                </span>
              </div>
            </div>
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                profile.theme.ring
              )}
            >
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

const ORBITAL_AREAS = [
  "lg:col-start-1 lg:col-end-5 lg:row-start-1",
  "lg:col-start-9 lg:col-end-13 lg:row-start-1",
  "lg:col-start-1 lg:col-end-5 lg:row-start-2 lg:mt-6",
  "lg:col-start-9 lg:col-end-13 lg:row-start-2 lg:mt-6",
];

export function Projects() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const isFourOrbital = PROJECTS.length === 4;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setParallax({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setHoveredSlug(null);
  };

  const handleOpen = (project: ProjectItem) => {
    setActiveProject(project.slug);
    proceduralAudio.playChime(523.25, 0.05);
    setDrawerProject(project);
  };

  return (
    <section
      id="projects"
      aria-labelledby={isFourOrbital ? "projects-heading" : "projects-heading-compact"}
      className="relative overflow-hidden border-t border-line/60 bg-[#03050c]/88 py-24 sm:py-32"
    >
      {/* Atmospheric midnight-blue & subtle violet radial backdrop */}
      <div
        aria-hidden="true"
        data-scrim="projects"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 48% at 50% 54%, rgba(47,123,255,0.22) 0%, rgba(16,32,78,0.16) 45%, rgba(3,5,12,0.94) 82%), radial-gradient(35% 32% at 15% 75%, rgba(139,123,255,0.16), transparent 72%), radial-gradient(32% 30% at 88% 72%, rgba(56,120,255,0.18), transparent 72%)",
        }}
      />

      {/* Orbital light swooshes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <ellipse
          cx="720"
          cy="430"
          rx="620"
          ry="210"
          stroke="url(#orbitBlue)"
          strokeWidth="1.2"
          transform="rotate(-8 720 430)"
        />
        <ellipse
          cx="720"
          cy="460"
          rx="520"
          ry="140"
          stroke="url(#orbitViolet)"
          strokeWidth="1"
          transform="rotate(6 720 460)"
        />
        <defs>
          <linearGradient id="orbitBlue" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2f7bff" stopOpacity="0" />
            <stop offset="30%" stopColor="#64a5ff" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#8b7bff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2f7bff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orbitViolet" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8b7bff" stopOpacity="0" />
            <stop offset="50%" stopColor="#4cc9f0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8b7bff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle floating glass cubes in outer negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[3%] top-[14%] hidden h-11 w-11 rotate-12 rounded-[6px] border border-teal-300/35 bg-teal-400/8 shadow-[0_0_24px_rgba(45,212,191,0.18)] lg:block"
        style={{
          transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -12}px, 0) rotate(22deg)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2.5%] top-[24%] hidden h-14 w-14 -rotate-12 rounded-[6px] border border-accent-bright/40 bg-accent/10 shadow-[0_0_28px_rgba(47,123,255,0.22)] lg:block"
        style={{
          transform: `translate3d(${parallax.x * 16}px, ${parallax.y * -10}px, 0) rotate(-18deg)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[1.8%] hidden h-10 w-10 rotate-45 rounded-[4px] border border-accent-violet/45 bg-accent-violet/10 lg:block"
        style={{
          transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 14}px, 0) rotate(32deg)`,
        }}
      />

      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="mx-auto w-full max-w-[1560px] px-[clamp(1.25rem,3.2vw,3.5rem)] relative z-10"
      >
        {/* Mobile/Tablet heading OR heading for dynamic >4 / <4 project counts */}
        <div className={cn("mb-12 text-center", isFourOrbital ? "lg:hidden" : "block")}>
          <CenterMonument parallax={parallax} compact />
        </div>

        {isFourOrbital ? (
          /* Iconic 4-project orbital centerpiece with glowing pedestal & glass cube */
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:items-center lg:gap-x-4 lg:gap-y-8">
            <div className="hidden lg:col-start-5 lg:col-end-9 lg:row-start-1 lg:row-end-3 lg:flex lg:items-center lg:justify-center">
              <CenterMonument parallax={parallax} />
            </div>

            {PROJECTS.map((project, idx) => (
              <ProjectExhibitCard
                key={project.slug}
                project={project}
                profile={getFloatProfile(idx, PROJECTS.length)}
                isHovered={hoveredSlug === project.slug}
                parallax={parallax}
                className={ORBITAL_AREAS[idx]}
                onHover={setHoveredSlug}
                onOpen={handleOpen}
              />
            ))}
          </div>
        ) : (
          /* Dynamic floating field for ANY project count (1, 2, 3, 5, 6, 8, 12+...) */
          <div className="grid grid-cols-1 gap-9 sm:gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
            {PROJECTS.map((project, idx) => (
              <ProjectExhibitCard
                key={project.slug}
                project={project}
                profile={getFloatProfile(idx, PROJECTS.length)}
                isHovered={hoveredSlug === project.slug}
                parallax={parallax}
                onHover={setHoveredSlug}
                onOpen={handleOpen}
              />
            ))}
          </div>
        )}

        {/* Concise factual scope footnote */}
        <p className="mt-14 text-center font-mono text-[11px] leading-relaxed text-ink-secondary">
          Click any exhibit to inspect architecture, stack &amp; actual contribution
          · KnowledgeOS AI/RAG service was built separately from Amit&apos;s frontend &amp; backend scope.
        </p>
      </div>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
