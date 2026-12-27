"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROFILE } from "@/data/profile";
import { proceduralAudio } from "@/lib/proceduralAudio";

/**
 * CHAMBER 05 — THE OPEN HORIZON (Contact Finale)
 * Serene unobstructed finale framing the glowing horizon portal and direct channels.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const github = PROFILE.social.find((s) => s.platform === "github");
  const linkedin = PROFILE.social.find((s) => s.platform === "linkedin");

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      proceduralAudio.playChime(659.25, 0.05);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-svh flex-col justify-end py-28 sm:py-32"
    >
      {/* Subtle lower horizon fade only so the colossal twilight portal shines above */}
      <div
        aria-hidden="true"
        data-scrim="bottom"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
        style={{
          background:
            "linear-gradient(0deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.46) 55%, rgba(6,10,18,0) 100%)",
        }}
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div style={{ textShadow: "0 2px 18px rgba(4,6,11,0.95)" }}>
            <Eyebrow index="06" label="Final Destination — Contact" />
          </div>

          <h2
            id="contact-heading"
            className="font-display-tight mt-5 text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium uppercase leading-[0.98] text-ink"
            style={{ textShadow: "0 10px 42px rgba(0,0,0,0.65)" }}
          >
            Have an idea?
            <br />
            Let&apos;s build something.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
            Interested in building something meaningful or discussing an
            opportunity? Let&apos;s connect.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            {linkedin ? (
              <ButtonLink href={linkedin.href} external variant="primary" size="lg">
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}

            {github ? (
              <ButtonLink
                href={github.href}
                external
                variant="secondary"
                size="lg"
                className="bg-obsidian/55 backdrop-blur-sm"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}

            {PROFILE.email ? (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-13 items-center gap-2 rounded-full border border-line-strong bg-obsidian/55 px-6 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-line-accent hover:bg-accent/15"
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

        <div className="border-t border-line/80 bg-obsidian/55 p-6 backdrop-blur-md lg:col-span-5 lg:border lg:border-line">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
              Direct Channels
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-status-live"
                aria-hidden="true"
              />
              {PROFILE.location ?? "Active"}
            </span>
          </div>

          <ul className="divide-y divide-line">
            {PROFILE.social.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 transition-colors"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink group-hover:text-accent-bright">
                      {link.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-secondary">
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
                  className="group flex items-center justify-between py-3.5 transition-colors"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink group-hover:text-accent-bright">
                      Email
                    </span>
                    <span className="font-mono text-[11px] text-ink-secondary">
                      {PROFILE.email}
                    </span>
                  </div>
                  <Mail
                    className="h-4 w-4 text-ink-muted group-hover:text-accent-bright"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ) : null}

            <li>
              <a
                href="/resume.pdf"
                download="Amit_Yadav_Resume.pdf"
                className="group flex items-center justify-between py-3.5 transition-colors"
              >
                <div>
                  <span className="block text-sm font-medium text-ink group-hover:text-accent-bright">
                    Resume (PDF)
                  </span>
                  <span className="font-mono text-[11px] text-ink-secondary">
                    Amit_Yadav_Resume.pdf
                  </span>
                </div>
                <Download
                  className="h-4 w-4 text-ink-muted group-hover:text-accent-bright"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
