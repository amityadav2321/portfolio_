"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const github = PROFILE.social.find((s) => s.platform === "github");
  const linkedin = PROFILE.social.find((s) => s.platform === "linkedin");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      <div className="editorial-container relative z-10 my-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left editorial identity stack — right column stays open for 3D Monolith Core */}
        <div className="lg:col-span-7">
          <div data-hero-reveal>
            <Eyebrow index="00" label={PROFILE.positioning} className="mb-7" />
          </div>

          <h1
            id="hero-heading"
            data-hero-reveal
            className="font-display-tight text-[clamp(3rem,7.2vw,6.25rem)] font-medium leading-[0.95] text-ink"
          >
            {PROFILE.name}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary sm:text-xl"
          >
            {PROFILE.tagline}
          </p>

          <div
            data-hero-reveal
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="#projects" variant="primary" size="lg">
              <span>Explore Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </ButtonLink>

            <ButtonLink href="#contact" variant="secondary" size="lg">
              <span>Contact</span>
            </ButtonLink>
          </div>
        </div>

        {/* Deliberately open focal space for the floating 3D System Core */}
        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="editorial-container relative z-10 mt-14 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          data-hero-reveal
          className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span
              className="h-1.5 w-1.5 rounded-full bg-status-live"
              aria-hidden="true"
            />
            Current Role
          </span>
          <span className="text-sm text-ink">
            {PROFILE.role} ·{" "}
            <span className="text-ink-secondary">{PROFILE.company}</span>
          </span>
        </div>

        <div
          data-hero-reveal
          className="flex flex-wrap items-center gap-6"
        >
          {github ? (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {linkedin ? (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <a
            href="#about"
            className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
