"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE, PROFILE_METRICS } from "@/data/profile";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setHighlightedLayer } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";

const ARCHITECTURE_LAYERS = [
  {
    index: "L1",
    slab: 0,
    title: "Interface Plane",
    detail: "React, Next.js, TypeScript, Tailwind CSS & interactive WebGL.",
  },
  {
    index: "L2",
    slab: 1,
    title: "API Gateway",
    detail: "REST APIs, JWT auth, RBAC policies & WebSocket/SSE streams.",
  },
  {
    index: "L3",
    slab: 2,
    title: "Service Core",
    detail: "Node.js, Express, Spring Boot, Socket.IO & WebRTC signaling.",
  },
  {
    index: "L4",
    slab: 3,
    title: "Data Layer",
    detail: "PostgreSQL, pgvector, MySQL, MongoDB, Hibernate & Prisma.",
  },
  {
    index: "L5",
    slab: 4,
    title: "Deployment Infra",
    detail: "AWS EC2, Docker containers, CI/CD & GitHub Actions.",
  },
];

/**
 * CHAMBER 01 — UNOBSTRUCTED ABOUT & INTERACTIVE 5-LAYER TOWER
 * Left-edge editorial HUD leaves the colossal floating Layer Tower exposed on the right.
 */
export function About() {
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
      className="relative flex min-h-svh flex-col justify-center py-28 sm:py-36"
    >
      {/* Subtle left-side scrim only so the 5-layer 3D tower stays vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,6,11,0.82) 0%, rgba(4,6,11,0.52) 42%, rgba(4,6,11,0.0) 76%)",
        }}
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow index="01" label="Chamber — Architecture" />
          <h2
            id="about-heading"
            className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
          >
            Systems first. Interfaces sharp.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-[1.78] text-ink/85 sm:text-base">
            {PROFILE.summary}
          </p>

          {/* Compact verified snapshot strip */}
          <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line/80 backdrop-blur-sm sm:grid-cols-4">
            {PROFILE_METRICS.map((metric) => (
              <div key={metric.label} className="bg-obsidian/70 px-3.5 py-3">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="font-display mt-1 text-base font-medium text-ink">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Interactive 5-Layer Tower controls — click to fly camera into that stratum */}
          <div className="mt-8" onMouseLeave={() => handleHover(null)}>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                Click any stratum to fly the camera
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright">
                {activeLayer !== null ? ARCHITECTURE_LAYERS[activeLayer]?.index : "ALL 5"}
              </span>
            </div>

            <div className="divide-y divide-line border border-line bg-obsidian/62 backdrop-blur-sm">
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
                      "flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors",
                      isActive ? "bg-accent/14" : "hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.12em]",
                          isActive ? "text-accent-bright" : "text-ink-muted"
                        )}
                      >
                        {layer.index}
                      </span>
                      <div>
                        <span className="block font-display text-sm font-medium text-ink">
                          {layer.title}
                        </span>
                        <span className="hidden text-xs text-ink-secondary sm:block">
                          {layer.detail}
                        </span>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                        isActive ? "bg-accent-bright" : "bg-line-strong"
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
