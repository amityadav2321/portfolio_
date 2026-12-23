"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE, PROFILE_METRICS } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";
import { setHighlightedLayer } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";

const ARCHITECTURE_LAYERS = [
  {
    index: "L1",
    slab: 0,
    title: "Interface Plane",
    detail: "Accessible, responsive frontends engineered for speed and clarity.",
  },
  {
    index: "L2",
    slab: 1,
    title: "API Gateway",
    detail: "Structured REST APIs, request validation, and authentication flows.",
  },
  {
    index: "L3",
    slab: 2,
    title: "Service Core",
    detail: "Application logic, real-time messaging, and peer communication.",
  },
  {
    index: "L4",
    slab: 3,
    title: "Data & Deployment",
    detail: "Relational/document modeling, integration, and reliable delivery.",
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [pinnedLayer, setPinnedLayer] = useState<number | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const activeLayer = hoveredLayer ?? pinnedLayer;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleHover = (slab: number | null) => {
    setHoveredLayer(slab);
    setHighlightedLayer(slab ?? pinnedLayer);
  };

  const handleTogglePin = (slab: number) => {
    const next = pinnedLayer === slab ? null : slab;
    setPinnedLayer(next);
    setHighlightedLayer(next ?? hoveredLayer);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-line bg-obsidian/72 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Left heading column */}
        <div className="lg:col-span-4">
          <div data-about-reveal>
            <Eyebrow index="01" label="About" />
          </div>
          <h2
            id="about-heading"
            data-about-reveal
            className="font-display-tight mt-5 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
          >
            Systems first. Interfaces sharp.
          </h2>
          <p
            data-about-reveal
            className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted"
          >
            Full-Stack · Backend Architecture
          </p>

          {/* Verified profile snapshot */}
          <dl
            data-about-reveal
            className="mt-10 grid grid-cols-2 gap-px border border-line bg-line"
          >
            {PROFILE_METRICS.map((metric) => (
              <div key={metric.label} className="bg-obsidian/92 p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="font-display mt-1.5 text-xl font-medium text-ink">
                  {metric.value}
                </dd>
                <dd className="mt-0.5 text-[11px] text-ink-secondary">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right narrative + interactive architecture legend */}
        <div className="lg:col-span-7 lg:col-start-6">
          <p
            data-about-reveal
            className="text-base leading-[1.78] text-ink-secondary sm:text-lg"
          >
            {PROFILE.summary}
          </p>

          <ul
            data-about-reveal
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            {PROFILE.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-sm text-ink">
                <span
                  className="h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>

          {/* Interactive 4-layer System Core legend linked directly to the 3D monolith */}
          <div
            data-about-reveal
            className="mt-12 border-t border-line pt-8"
            onMouseLeave={() => handleHover(null)}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Stack Layers — Hover or click to pin on monolith
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-bright">
                {activeLayer !== null ? ARCHITECTURE_LAYERS[activeLayer]?.index : "ALL"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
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
                      "flex flex-col items-start gap-1.5 bg-obsidian/92 p-5 text-left transition-colors",
                      isActive ? "bg-graphite/95" : "hover:bg-graphite/80"
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.14em] transition-colors",
                          isActive ? "text-accent-bright" : "text-ink-muted"
                        )}
                      >
                        {layer.index}
                      </span>
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          isActive ? "bg-accent" : "bg-line-strong"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-display text-base font-medium text-ink">
                      {layer.title}
                    </span>
                    <span className="text-xs leading-relaxed text-ink-secondary">
                      {layer.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
