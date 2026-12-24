"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const github = PROFILE.social.find((s) => s.platform === "github");
  const linkedin = PROFILE.social.find((s) => s.platform === "linkedin");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-end pt-24 pb-10 sm:pt-28 sm:pb-12"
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

      <div className="editorial-container relative z-10 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
        {/* Left — primary identity & actions */}
        <div className="md:col-span-7">
          <div style={{ textShadow: "0 2px 18px rgba(4,6,11,0.9)" }}>
            <Eyebrow index="00" label={PROFILE.positioning} className="mb-5" />
          </div>

          <h1
            id="hero-heading"
            className="font-display-tight text-[clamp(3.1rem,8vw,7.25rem)] font-medium leading-[0.92] tracking-[-0.04em] text-ink"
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

        {/* Right — floating editorial portrait (tablet & desktop only) + live status & social strip */}
        <div className="flex flex-col gap-5 md:col-span-5 md:items-end md:text-right">
          <motion.figure
            initial={reducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group relative hidden w-full md:block md:max-w-[236px] lg:max-w-[300px] xl:max-w-[340px]"
          >
            {/* Subtle index header above frame */}
            <div className="mb-2 flex items-center justify-between px-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-status-live shadow-[0_0_8px_rgba(52,211,153,0.85)]"
                  aria-hidden="true"
                />
                <span>Portrait — 00</span>
              </span>
              <span className="text-ink-muted">{PROFILE.location ?? "India"}</span>
            </div>

            <div
              className={cn("relative", !reducedMotion && "animate-project-float")}
              style={
                {
                  "--float-duration": "7.8s",
                  "--float-delay": "0.15s",
                } as React.CSSProperties
              }
            >
              {/* Soft electric-blue glow behind frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(47,123,255,0.22),transparent_70%)] opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Obsidian matte frame shell */}
              <div className="relative rounded-[14px] border border-line-strong bg-obsidian/86 p-2 shadow-[0_32px_72px_-26px_rgba(0,0,0,0.94),0_0_38px_-16px_rgba(47,123,255,0.34)] backdrop-blur-md transition-colors duration-300 group-hover:border-line-accent">
                {/* Corner registration ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 rounded-tl-[14px] border-t-2 border-l-2 border-accent-bright/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 rounded-tr-[14px] border-t-2 border-r-2 border-accent-bright/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 rounded-bl-[14px] border-b-2 border-l-2 border-accent-bright/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 rounded-br-[14px] border-r-2 border-b-2 border-accent-bright/85"
                />

                {/* Original crisp portrait with subtle dark edge vignette */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[9px] bg-obsidian">
                  <Image
                    src="/images/amit-portrait.jpg"
                    alt="Portrait of Amit Yadav"
                    fill
                    priority
                    sizes="(max-width: 1024px) 236px, 340px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 84% 80% at 50% 42%, transparent 50%, rgba(4,6,11,0.56) 100%), linear-gradient(180deg, rgba(4,6,11,0.12) 0%, transparent 28%, transparent 66%, rgba(4,6,11,0.82) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3.5 py-2.5 text-left">
                    <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-ink/95">
                      {PROFILE.name}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-status-live shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.figure>

          <div className="flex flex-col gap-3 border-t border-line/80 pt-4 md:items-end md:border-t-0 md:pt-0">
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

            <div className="flex flex-wrap items-center gap-5 md:justify-end">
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
      </div>
    </section>
  );
}
