"use client";

import { useEffect, useRef } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from "@/data/credentials";
import { EXPERIENCE } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-exp-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-line bg-obsidian/76 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div className="editorial-container">
        <div data-exp-reveal>
          <Eyebrow index="02" label="Experience" />
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="experience-heading"
            data-exp-reveal
            className="font-display-tight text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
          >
            Engineering Experience
          </h2>
          <span
            data-exp-reveal
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted"
          >
            Verified Roles Only
          </span>
        </div>

        <div className="mt-12 border-t border-line">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              data-exp-reveal
              className="relative grid grid-cols-1 gap-8 border-b border-line py-10 lg:grid-cols-12"
            >
              {/* Left role timeline anchor */}
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-status-live"
                    aria-hidden="true"
                  />
                  <span>{item.period}</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-medium text-ink sm:text-3xl">
                  {item.company}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                  {item.role}
                </p>
                {item.location ? (
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {item.location}
                  </p>
                ) : null}
              </div>

              {/* Right verified summary & optional highlights/technologies */}
              <div className="lg:col-span-7 lg:col-start-6">
                <p className="text-base leading-[1.75] text-ink-secondary">
                  {item.summary}
                </p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <Tag key={tech} label={tech} tone="accent" />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {/* Education, Achievements & Certifications */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Education & Achievements */}
          <div className="space-y-12 lg:col-span-7">
            <div data-exp-reveal>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-bright">
                Education
              </h3>
              <div className="mt-5 border-t border-line">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="border-b border-line py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-medium text-ink">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-[11px] text-ink-muted">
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
            </div>

            <div data-exp-reveal>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-bright">
                Recognition & Achievements
              </h3>
              <ul className="mt-5 divide-y divide-line border-t border-b border-line">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.title} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-base font-medium text-ink">
                        {ach.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        {ach.meta}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {ach.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div data-exp-reveal className="lg:col-span-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-bright">
              Certifications
            </h3>
            <ul className="mt-5 divide-y divide-line border border-line bg-obsidian/90">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex items-center justify-between gap-4 px-5 py-4"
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
                    <span className="shrink-0 rounded-[2px] border border-line-accent bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent-bright">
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
