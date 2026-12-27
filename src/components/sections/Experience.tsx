"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { EDUCATION } from "@/data/credentials";
import { EXPERIENCE } from "@/data/experience";

/**
 * CHAMBER — EXPERIENCE & EDUCATION
 * Focused, credible career exhibit highlighting Thoughtsketch Technologies & SPPU B.Tech.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative flex min-h-svh flex-col justify-center border-t border-line/70 py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        data-scrim="radial"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 75% at 50% 50%, rgba(4,7,14,0.78) 0%, rgba(4,7,14,0.40) 70%, rgba(4,7,14,0.10) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <Eyebrow index="03" label="Experience & Education" />
        <h2
          id="experience-heading"
          className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
        >
          Professional Journey
        </h2>

        {/* Role Exhibit */}
        <div className="mt-10 border-t border-b border-line/80 bg-obsidian/58 backdrop-blur-sm">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-6 px-5 py-9 sm:px-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-status-live"
                    aria-hidden="true"
                  />
                  {item.period}
                </span>
                <h3 className="font-display mt-3 text-2xl font-medium text-ink sm:text-3xl">
                  {item.company}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                  {item.role}
                </p>
              </div>
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-base leading-[1.78] text-ink/90">
                  {item.summary}
                </p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 border-t border-line/70 pt-5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <Tag key={tech} label={tech} tone="accent" />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-8 border border-line bg-obsidian/56 p-6 backdrop-blur-sm sm:p-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
            Education
          </h3>
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <h4 className="font-display text-xl font-medium text-ink sm:text-2xl">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm text-ink-secondary">
                  {edu.institution} · {edu.location}
                </p>
              </div>
              <div className="sm:text-right">
                <span className="block font-mono text-[11px] text-ink-secondary">
                  {edu.period}
                </span>
                <span className="mt-1 block font-mono text-xs text-accent-bright">
                  {edu.score} · {edu.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
