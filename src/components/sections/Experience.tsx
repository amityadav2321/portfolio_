"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from "@/data/credentials";
import { EXPERIENCE } from "@/data/experience";

/**
 * CHAMBER 02 — TIMELINE COLONNADE (Experience, Education & Recognition)
 * Floating glassless editorial spread hovering cleanly over the reflective pylon hall.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative flex min-h-svh flex-col justify-center py-28 sm:py-36"
    >
      {/* Gentle central vignette only — keeps flanking colonnade skylights luminous */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 75% at 50% 50%, rgba(5,8,14,0.72) 0%, rgba(5,8,14,0.36) 70%, rgba(5,8,14,0.08) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <Eyebrow index="02" label="Chamber — Colonnade" />
        <h2
          id="experience-heading"
          className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
        >
          Experience &amp; Credentials
        </h2>

        {/* Featured Role */}
        <div className="mt-10 border-t border-b border-line/80 bg-obsidian/45 backdrop-blur-sm">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-6 px-5 py-7 sm:px-7 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-status-live"
                    aria-hidden="true"
                  />
                  {item.period}
                </span>
                <h3 className="font-display mt-2 text-2xl font-medium text-ink sm:text-3xl">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{item.role}</p>
              </div>
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm leading-[1.75] text-ink/90 sm:text-base">
                  {item.summary}
                </p>
                {item.technologies.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <Tag key={tech} label={tech} tone="accent" />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {/* Education, Recognition & Certifications — clean open editorial columns */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="border-t border-line/80 bg-obsidian/42 p-5 backdrop-blur-sm sm:p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                Education
              </h3>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-medium text-ink">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-[11px] text-ink-secondary">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-accent-bright">
                    {edu.score} · {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-line/80 bg-obsidian/42 p-5 backdrop-blur-sm sm:p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                Recognition &amp; Achievements
              </h3>
              <ul className="mt-4 divide-y divide-line">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.title} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-sm font-medium text-ink sm:text-base">
                        {ach.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        {ach.meta}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {ach.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-line/80 bg-obsidian/42 p-5 backdrop-blur-sm sm:p-6 lg:col-span-5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
              Certifications
            </h3>
            <ul className="mt-4 divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink">
                      {cert.title}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {cert.issuer}
                    </span>
                  </div>
                  {cert.score ? (
                    <span className="shrink-0 rounded-[2px] border border-line-accent bg-accent/15 px-2 py-0.5 font-mono text-[10px] text-accent-bright">
                      {cert.score}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
