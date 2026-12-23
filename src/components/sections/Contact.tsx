"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const github = PROFILE.social.find((s) => s.platform === "github");
  const linkedin = PROFILE.social.find((s) => s.platform === "linkedin");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-contact-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.8,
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

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-line bg-obsidian/70 py-28 backdrop-blur-[2px] sm:py-36"
    >
      <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
        {/* Left closing editorial CTA */}
        <div className="lg:col-span-7">
          <div data-contact-reveal>
            <Eyebrow index="05" label="Contact" />
          </div>

          <h2
            id="contact-heading"
            data-contact-reveal
            className="font-display-tight mt-5 text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium leading-[1.0] text-ink"
          >
            Let&apos;s build something dependable.
          </h2>

          <p
            data-contact-reveal
            className="mt-6 max-w-xl text-base leading-[1.75] text-ink-secondary sm:text-lg"
          >
            Open to conversations on backend engineering, full-stack systems,
            real-time applications, and software engineering opportunities.
          </p>

          <div
            data-contact-reveal
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            {linkedin ? (
              <ButtonLink href={linkedin.href} external variant="primary" size="lg">
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}

            {github ? (
              <ButtonLink href={github.href} external variant="secondary" size="lg">
                <span>Explore GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}

            {PROFILE.email ? (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-13 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-ink transition-colors hover:border-line-accent hover:bg-accent/10"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-status-live" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-accent-bright" aria-hidden="true" />
                )}
                <span>{copied ? "Email copied" : "Copy email"}</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Right structured directory card */}
        <div
          data-contact-reveal
          className="border border-line bg-obsidian/90 p-6 sm:p-8 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              Direct Channels
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-status-live"
                aria-hidden="true"
              />
              Verified
            </span>
          </div>

          <ul className="divide-y divide-line">
            {PROFILE.social.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink group-hover:text-accent-bright">
                      {link.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {link.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}

            {PROFILE.email ? (
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink group-hover:text-accent-bright">
                      Email
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {PROFILE.email}
                    </span>
                  </div>
                  <Mail
                    className="h-4 w-4 text-ink-muted group-hover:text-accent-bright"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ) : (
              <li className="py-4">
                <span className="block text-xs leading-relaxed text-ink-secondary">
                  Reach out directly via LinkedIn or GitHub for engineering
                  inquiries and collaborations.
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
