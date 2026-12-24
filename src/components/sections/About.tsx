"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE, PROFILE_METRICS } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setHighlightedLayer } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";

const STACK_PILLARS = [
  {
    tier: "PRIMARY",
    label: "MERN Stack",
    detail: "MongoDB · Express.js · React.js · Node.js",
    dot: "bg-accent-bright",
    text: "text-accent-bright",
    border: "border-blue-400/40",
    bg: "bg-blue-500/10",
  },
  {
    tier: "BACKEND",
    label: "Java & Spring Boot",
    detail: "Spring AI · REST APIs · Hibernate · JPA",
    dot: "bg-accent-violet",
    text: "text-accent-violet",
    border: "border-indigo-400/40",
    bg: "bg-indigo-500/10",
  },
  {
    tier: "INFRA & RT",
    label: "Docker & Cloud",
    detail: "AWS EC2 · CI/CD · PostgreSQL · WebRTC · Socket.IO",
    dot: "bg-cyan-400",
    text: "text-cyan-300",
    border: "border-cyan-400/40",
    bg: "bg-cyan-500/10",
  },
];

const ARCHITECTURE_LAYERS = [
  {
    index: "L1",
    slab: 0,
    title: "Interface Plane",
    detail: "React.js, Next.js, Redux Toolkit, TypeScript & Tailwind CSS.",
    dot: "bg-accent-bright",
  },
  {
    index: "L2",
    slab: 1,
    title: "API Gateway",
    detail: "REST APIs, JWT auth, RBAC policies & WebSocket / SSE streams.",
    dot: "bg-accent-violet",
  },
  {
    index: "L3",
    slab: 2,
    title: "Service Core",
    detail: "Node.js & Express.js (MERN), Spring Boot (Java), Socket.IO & WebRTC.",
    dot: "bg-accent-bright",
  },
  {
    index: "L4",
    slab: 3,
    title: "Data Layer",
    detail: "MongoDB, PostgreSQL, pgvector, MySQL, Prisma & Hibernate.",
    dot: "bg-cyan-400",
  },
  {
    index: "L5",
    slab: 4,
    title: "Deployment Infra",
    detail: "Docker containers, AWS EC2, CI/CD & GitHub Actions.",
    dot: "bg-accent-violet",
  },
];

/**
 * CHAMBER 01 — UNOBSTRUCTED ABOUT & INTERACTIVE 5-LAYER TOWER
 * Left-edge editorial HUD highlights MERN first, then Spring Boot, Docker & Cloud
 * while leaving the colossal floating 3D Layer Tower exposed on the right.
 */
export function About() {
  const reducedMotion = useReducedMotion();
  const [pinnedLayer, setPinnedLayer] = useState<number | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const activeLayer = hoveredLayer ?? pinnedLayer;

  const handleHover = (slab: number | null) => {
    setHoveredLayer(slab);
    setHighlightedLayer(slab ?? pinnedLayer);
  };

  const handleTogglePin = (slab: number) => {
    const next = pinnedLayer === slab ? null : slab;
    setPinnedLayer(next);
    setHighlightedLayer(next ?? hoveredLayer);
    proceduralAudio.playChime(392 + slab * 68, 0.045);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden py-28 sm:py-36"
    >
      {/* Subtle left-side scrim only so the 5-layer 3D tower stays vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(3,5,10,0.88) 0%, rgba(3,5,10,0.6) 46%, rgba(3,5,10,0.0) 80%)",
        }}
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Eyebrow index="01" label="Chamber — Architecture" />
            <h2
              id="about-heading"
              className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
            >
              Systems first. Interfaces sharp.
            </h2>

            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
              <p className="max-w-xl flex-1 text-sm leading-[1.78] text-ink/90 sm:text-base">
                {PROFILE.summary}
              </p>

              {/* Floating editorial portrait frame */}
              <motion.figure
                initial={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mx-auto w-[184px] shrink-0 sm:mx-0 sm:w-[168px] md:w-[178px]"
              >
                <div
                  className={cn(
                    "relative",
                    !reducedMotion && "animate-project-float"
                  )}
                  style={
                    {
                      "--float-duration": "7.5s",
                      "--float-delay": "0.2s",
                    } as React.CSSProperties
                  }
                >
                  {/* Subtle ambient electric-blue halo behind frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(47,123,255,0.22),transparent_70%)] opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Obsidian frame shell */}
                  <div className="relative rounded-[10px] border border-line-strong bg-obsidian/90 p-1.5 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.92),0_0_30px_-14px_rgba(47,123,255,0.32)] backdrop-blur-md transition-colors duration-300 group-hover:border-line-accent">
                    {/* Architectural corner registration ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -left-px h-3 w-3 rounded-tl-[10px] border-t-2 border-l-2 border-accent-bright/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -right-px h-3 w-3 rounded-tr-[10px] border-t-2 border-r-2 border-accent-bright/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 rounded-bl-[10px] border-b-2 border-l-2 border-accent-bright/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 rounded-br-[10px] border-r-2 border-b-2 border-accent-bright/80"
                    />

                    {/* Portrait viewport — original photo colors with subtle dark edge vignette */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-obsidian">
                      <Image
                        src="/images/amit-portrait.jpg"
                        alt="Portrait of Amit Yadav"
                        fill
                        sizes="(max-width: 640px) 184px, 178px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />

                      {/* Subtle dark radial edge vignette + soft bottom fade */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(ellipse 80% 78% at 50% 42%, transparent 48%, rgba(4,6,11,0.58) 100%), linear-gradient(180deg, rgba(4,6,11,0.12) 0%, transparent 28%, transparent 66%, rgba(4,6,11,0.82) 100%)",
                        }}
                      />

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-2.5 py-2">
                        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-ink/95">
                          Amit Yadav
                        </span>
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-status-live shadow-[0_0_8px_rgba(52,211,153,0.85)]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.figure>
            </div>
          </motion.div>

          {/* Animated Core Stack Priority Pillars: MERN -> Spring Boot -> Docker & Cloud */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {STACK_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.label}
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className={cn(
                  "group relative overflow-hidden rounded-[6px] border p-3.5 backdrop-blur-md",
                  pillar.border,
                  pillar.bg
                )}
              >
                {!reducedMotion ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-skill-scan"
                  />
                ) : null}
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn("h-1.5 w-1.5 rounded-full", pillar.dot)}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "font-mono text-[9px] uppercase tracking-[0.16em]",
                      pillar.text
                    )}
                  >
                    {pillar.tier}
                  </span>
                </div>
                <p className="font-display mt-1.5 text-sm font-medium text-white">
                  {pillar.label}
                </p>
                <p className="mt-1 text-[10.5px] leading-snug text-ink-secondary">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Compact verified snapshot strip (Recognition / Cummins removed) */}
          <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line/80 backdrop-blur-sm sm:grid-cols-4">
            {PROFILE_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: 0.1 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden bg-obsidian/74 px-3.5 py-3 transition-colors hover:bg-graphite/90"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent-bright transition-transform duration-300 group-hover:scale-x-100"
                />
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="font-display mt-1 text-base font-medium text-ink">
                  {metric.value}
                </dd>
                <dd className="mt-0.5 text-[10px] text-ink-secondary">
                  {metric.detail}
                </dd>
              </motion.div>
            ))}
          </dl>

          {/* Interactive 5-Layer Tower controls — hover or click to fly the 3D camera */}
          <div className="mt-7" onMouseLeave={() => handleHover(null)}>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                Hover or click a stratum to fly the 3D tower
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright">
                {activeLayer !== null
                  ? ARCHITECTURE_LAYERS[activeLayer]?.index
                  : "ALL 5"}
              </span>
            </div>

            <div className="divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-obsidian/66 backdrop-blur-md">
              {ARCHITECTURE_LAYERS.map((layer) => {
                const isActive = activeLayer === layer.slab;
                const isPinned = pinnedLayer === layer.slab;
                return (
                  <button
                    key={layer.index}
                    type="button"
                    aria-pressed={isPinned}
                    onMouseEnter={() => handleHover(layer.slab)}
                    onFocus={() => handleHover(layer.slab)}
                    onBlur={() => handleHover(null)}
                    onClick={() => handleTogglePin(layer.slab)}
                    className={cn(
                      "group relative flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors",
                      isActive ? "bg-accent/14" : "hover:bg-white/[0.04]"
                    )}
                  >
                    {/* Spring sliding left indicator rail */}
                    {isActive ? (
                      <motion.span
                        layoutId="about-layer-indicator"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-y-0 left-0 w-[2.5px] bg-accent-bright shadow-[0_0_12px_rgba(100,165,255,0.9)]"
                        aria-hidden="true"
                      />
                    ) : null}

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.12em] transition-colors",
                          isActive ? "text-accent-bright" : "text-ink-muted"
                        )}
                      >
                        {layer.index}
                      </span>
                      <div>
                        <span className="block font-display text-sm font-medium text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                          {layer.title}
                        </span>
                        <span className="hidden text-xs text-ink-secondary sm:block">
                          {layer.detail}
                        </span>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full transition-all duration-200",
                        isActive
                          ? cn(layer.dot, "scale-125 shadow-[0_0_10px_currentColor]")
                          : "bg-line-strong"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Open space allowing the 5-layer floating 3D tower to breathe unobstructed */}
        <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
