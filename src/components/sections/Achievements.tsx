import { Eyebrow } from "@/components/ui/Eyebrow";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/credentials";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-t border-line/70 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 50%, rgba(3,5,10,0.82) 0%, rgba(3,5,10,0.48) 70%, rgba(3,5,10,0.12) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <Eyebrow label="Recognition & Credentials" />
        <h2
          id="achievements-heading"
          className="font-display-tight mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
        >
          Achievements &amp; Certifications
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Highlighted Achievements */}
          <div className="grid grid-cols-1 gap-px border border-line bg-line/75 sm:grid-cols-2 lg:col-span-7">
            <article className="bg-obsidian/74 p-6 backdrop-blur-sm">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                Academic Standing
              </span>
              <p className="font-display mt-3 text-3xl font-medium text-ink">
                9.40 / 10
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                Computer Engineering CGPA (SPPU) · 6th Semester SGPA: 9.71
              </p>
            </article>

            {ACHIEVEMENTS.map((ach) => (
              <article
                key={ach.title}
                className="bg-obsidian/74 p-6 backdrop-blur-sm"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-violet">
                  {ach.meta}
                </span>
                <h3 className="font-display mt-3 text-lg font-medium leading-snug text-ink">
                  {ach.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {ach.description}
                </p>
              </article>
            ))}
          </div>

          {/* Prioritized Certifications */}
          <div className="border border-line bg-obsidian/74 p-6 backdrop-blur-sm lg:col-span-5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
              Selected Certifications
            </h3>
            <ul className="mt-4 divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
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
                    <span className="shrink-0 rounded-[2px] border border-line-accent bg-accent/14 px-2 py-0.5 font-mono text-[10px] text-accent-bright">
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
