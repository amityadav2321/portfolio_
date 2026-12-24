"use client";

import { ArrowDown, ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const github = PROFILE.social.find((s) => s.platform === "github");
  const linkedin = PROFILE.social.find((s) => s.platform === "linkedin");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-end pt-28 pb-10 sm:pb-12"
    >
      {/* Subtle bottom-left localized scrim only — Atrium Core shines completely unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
        style={{
          background:
            "linear-gradient(0deg, rgba(4,6,11,0.88) 0%, rgba(4,6,11,0.44) 55%, rgba(4,6,11,0) 100%)",
        }}
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div style={{ textShadow: "0 2px 18px rgba(4,6,11,0.9)" }}>
            <Eyebrow index="00" label={PROFILE.positioning} className="mb-5" />
          </div>

          <h1
            id="hero-heading"
            className="font-display-tight text-[clamp(3.25rem,8.5vw,7.5rem)] font-medium leading-[0.92] tracking-[-0.04em] text-ink"
            style={{ textShadow: "0 12px 48px rgba(0,0,0,0.65)" }}
          >
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/90 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <ButtonLink href="#projects" variant="primary" size="lg">
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </ButtonLink>

            <ButtonLink
              href="#contact"
              variant="secondary"
              size="lg"
              className="bg-obsidian/45 backdrop-blur-sm"
            >
              <span>Let&apos;s Connect</span>
            </ButtonLink>

            <a
              href="/resume.pdf"
              download="Amit_Yadav_Resume.pdf"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong bg-obsidian/45 px-6 text-sm font-medium text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink"
            >
              <Download className="h-4 w-4 text-accent-bright" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Bottom-right live status & social strip */}
        <div className="flex flex-col gap-4 border-t border-line/80 pt-5 lg:col-span-4 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-status-live"
                aria-hidden="true"
              />
              {PROFILE.location ?? "Available"}
            </span>
            <p className="mt-1 text-sm font-medium text-ink">
              {PROFILE.role}
            </p>
            <p className="text-xs text-ink-secondary">{PROFILE.company}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 lg:justify-end">
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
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
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <a
              href="#about"
              className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright transition-colors hover:text-ink sm:inline-flex"
            >
              <span>Descend</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
