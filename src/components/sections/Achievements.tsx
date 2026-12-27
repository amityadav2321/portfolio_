import { CertificateGallery } from "@/components/achievements/CertificateGallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ACHIEVEMENTS } from "@/data/credentials";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-t border-line/70 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        data-scrim="radial"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 50%, rgba(3,5,10,0.82) 0%, rgba(3,5,10,0.48) 70%, rgba(3,5,10,0.12) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow label="Recognition & Credentials" />
            <h2
              id="achievements-heading"
              className="font-display-tight mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
            >
              Achievements &amp; Certificates
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
            15 verified credentials drifting in exhibition space — hover any
            certificate to pause, or click to focus in full detail.
          </p>
        </div>

        {/* Highlighted Milestones */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line/75 sm:grid-cols-2 lg:grid-cols-4">
          <article className="bg-obsidian/74 p-5 backdrop-blur-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
              Academic Standing
            </span>
            <p className="font-display mt-2 text-2xl font-medium text-ink">
              9.40 / 10
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Computer Engineering CGPA (SPPU) · 6th Sem SGPA: 9.71
            </p>
          </article>

          {ACHIEVEMENTS.map((ach) => (
            <article
              key={ach.title}
              className="bg-obsidian/74 p-5 backdrop-blur-sm"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-violet">
                {ach.meta}
              </span>
              <h3 className="font-display mt-2 text-base font-medium leading-snug text-ink">
                {ach.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {ach.description}
              </p>
            </article>
          ))}
        </div>

        {/* Drifting Floating Certificate Gallery + Lightbox Focus */}
        <CertificateGallery />
      </div>
    </section>
  );
}
