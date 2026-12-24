"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CERTIFICATE_RECORDS,
  type CertificateGroup,
  type CertificateRecord,
  type CertificateTheme,
} from "@/data/credentials";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { cn } from "@/lib/utils";

const MOBILE_TOP_IDS = [
  "knowledgeos-copyright",
  "100xdevs-fullstack",
  "iitb-cpp",
  "iitb-python",
];

const FILTER_OPTIONS: Array<"All" | CertificateGroup> = [
  "All",
  "Featured",
  "NPTEL",
  "IIT Bombay",
  "MongoDB",
];

const THEME_STYLES: Record<
  CertificateTheme,
  { surface: string; border: string; accent: string; badge: string }
> = {
  copyright: {
    surface: "from-[#1f160a] via-[#13100a] to-[#080a10]",
    border: "border-amber-400/55",
    accent: "text-amber-300",
    badge: "border-amber-400/50 bg-amber-500/15 text-amber-200",
  },
  cummins: {
    surface: "from-[#220b0d] via-[#12090d] to-[#060912]",
    border: "border-rose-400/55",
    accent: "text-rose-300",
    badge: "border-rose-400/50 bg-rose-500/15 text-rose-200",
  },
  fullstack: {
    surface: "from-[#0a1a36] via-[#070f21] to-[#050812]",
    border: "border-blue-400/55",
    accent: "text-blue-300",
    badge: "border-blue-400/50 bg-blue-500/15 text-blue-200",
  },
  java: {
    surface: "from-[#091c34] via-[#081224] to-[#17120c]",
    border: "border-sky-400/50",
    accent: "text-sky-300",
    badge: "border-sky-400/45 bg-sky-500/15 text-sky-200",
  },
  iitb: {
    surface: "from-[#1e150c] via-[#111017] to-[#060812]",
    border: "border-orange-300/45",
    accent: "text-orange-200",
    badge: "border-orange-300/45 bg-orange-500/15 text-orange-100",
  },
  "nptel-gold": {
    surface: "from-[#241b08] via-[#151109] to-[#070912]",
    border: "border-yellow-300/60",
    accent: "text-yellow-200",
    badge: "border-yellow-300/55 bg-yellow-400/15 text-yellow-100",
  },
  "nptel-silver": {
    surface: "from-[#151923] via-[#0d111a] to-[#060810]",
    border: "border-slate-300/45",
    accent: "text-slate-200",
    badge: "border-slate-300/40 bg-slate-300/12 text-slate-100",
  },
  infosys: {
    surface: "from-[#081d2c] via-[#08121f] to-[#050812]",
    border: "border-cyan-400/50",
    accent: "text-cyan-200",
    badge: "border-cyan-400/45 bg-cyan-500/15 text-cyan-100",
  },
  mongodb: {
    surface: "from-[#072116] via-[#06140f] to-[#040a0c]",
    border: "border-emerald-400/50",
    accent: "text-emerald-300",
    badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  },
};

// Carefully distributed percentage coordinates across the floating exhibition
// arena so all 15 cards drift freely with rich depth and minimal overlap.
const ARENA_SLOTS: Array<{ left: string; top: string; rot: number; dur: number; delay: number }> = [
  { left: "2%", top: "4%", rot: -3.5, dur: 15, delay: -1.2 },
  { left: "27%", top: "3%", rot: 2.8, dur: 17, delay: -3.4 },
  { left: "53%", top: "5%", rot: -2.2, dur: 14, delay: -2.1 },
  { left: "78%", top: "3%", rot: 3.5, dur: 16, delay: -5.0 },
  { left: "10%", top: "26%", rot: 2.2, dur: 18, delay: -4.2 },
  { left: "38%", top: "24%", rot: -3, dur: 15.5, delay: -0.8 },
  { left: "66%", top: "25%", rot: 2.6, dur: 17.5, delay: -6.1 },
  { left: "2%", top: "48%", rot: -2.8, dur: 16.5, delay: -2.8 },
  { left: "28%", top: "46%", rot: 2, dur: 14.5, delay: -5.4 },
  { left: "54%", top: "47%", rot: -3.2, dur: 18.5, delay: -1.9 },
  { left: "79%", top: "46%", rot: 3, dur: 15.2, delay: -3.9 },
  { left: "6%", top: "68%", rot: 3.2, dur: 17.2, delay: -4.7 },
  { left: "31%", top: "67%", rot: -2, dur: 16.2, delay: -2.5 },
  { left: "56%", top: "68%", rot: 2.5, dur: 14.8, delay: -0.5 },
  { left: "79%", top: "67%", rot: -3, dur: 16.8, delay: -6.3 },
];

function CertificatePlate({
  cert,
  large = false,
}: {
  cert: CertificateRecord;
  large?: boolean;
}) {
  const style = THEME_STYLES[cert.theme];

  if (cert.imageUrl) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden bg-[#060912]",
          large
            ? cert.theme === "copyright"
              ? "aspect-[3/4] max-h-[64vh] mx-auto"
              : "aspect-[16/11]"
            : "aspect-[16/10]"
        )}
      >
        <Image
          src={cert.imageUrl}
          alt={`${cert.title} — ${cert.issuer}`}
          fill
          sizes={large ? "(max-width: 768px) 92vw, 760px" : "220px"}
          priority={large}
          className="object-contain bg-[#060912]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-4",
        style.surface,
        large ? "aspect-[16/10] p-7 sm:p-10" : "aspect-[16/10]"
      )}
    >
      {/* Subtle diagonal credential guilloche lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 14px)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono uppercase tracking-[0.12em]",
            style.badge,
            large ? "text-[11px]" : "text-[8px]"
          )}
        >
          {cert.theme === "copyright" ? (
            <ShieldCheck className={large ? "h-3.5 w-3.5" : "h-2.5 w-2.5"} aria-hidden="true" />
          ) : (
            <Award className={large ? "h-3.5 w-3.5" : "h-2.5 w-2.5"} aria-hidden="true" />
          )}
          {cert.badge ?? "VERIFIED"}
        </span>
        {cert.score ? (
          <span
            className={cn(
              "font-mono font-semibold tabular-nums",
              style.accent,
              large ? "text-xl sm:text-2xl" : "text-xs"
            )}
          >
            {cert.score}
          </span>
        ) : null}
      </div>

      <div className="relative z-10 my-auto py-2">
        <p className={cn("font-mono uppercase tracking-[0.14em] text-ink-secondary", large ? "text-xs" : "text-[8px]")}>
          {cert.issuer}
        </p>
        <p
          className={cn(
            "font-display mt-1 font-medium leading-tight text-white",
            large ? "text-2xl sm:text-4xl" : "text-xs sm:text-[13px]"
          )}
        >
          {cert.title}
        </p>
        {large && cert.subtitle ? (
          <p className="mt-2 max-w-xl text-sm text-ink-secondary">{cert.subtitle}</p>
        ) : null}
        {large ? (
          <p className="mt-4 font-display text-base italic text-white/90">
            Awarded to Amit Yadav
          </p>
        ) : null}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
        <span className={cn("font-mono text-ink-secondary", large ? "text-xs" : "text-[8px]")}>
          {cert.date}
        </span>
        {cert.credentialId ? (
          <span className={cn("truncate font-mono text-ink-muted", large ? "text-[11px]" : "max-w-[90px] text-[7.5px]")}>
            {cert.credentialId}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function subscribeNoop() {
  return () => {};
}

export function CertificateGallery() {
  const reducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [filter, setFilter] = useState<"All" | CertificateGroup>("All");
  const [mode, setMode] = useState<"float" | "grid">("float");
  const [paused, setPaused] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const filteredCerts =
    filter === "All"
      ? CERTIFICATE_RECORDS
      : CERTIFICATE_RECORDS.filter((c) => c.group === filter);

  // Order the 4 priority certificates first so mobile (<640px) initially displays
  // KnowledgeOS Copyright, 100xDevs Full Stack, IIT Bombay C++, and IIT Bombay Python.
  const visibleCerts =
    filter === "All"
      ? [
          ...MOBILE_TOP_IDS.map((id) =>
            filteredCerts.find((c) => c.id === id)
          ).filter((c): c is CertificateRecord => Boolean(c)),
          ...filteredCerts.filter((c) => !MOBILE_TOP_IDS.includes(c.id)),
        ]
      : filteredCerts;

  const focusedCert =
    focusedIndex !== null ? visibleCerts[focusedIndex] ?? null : null;

  useEffect(() => {
    if (focusedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFocusedIndex(null);
      } else if (event.key === "ArrowRight") {
        setFocusedIndex((idx) =>
          idx === null ? null : (idx + 1) % visibleCerts.length
        );
      } else if (event.key === "ArrowLeft") {
        setFocusedIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [focusedIndex, visibleCerts.length]);

  const openCert = (idx: number) => {
    proceduralAudio.playChime(523.25, 0.045);
    setFocusedIndex(idx);
  };

  return (
    <div className="mt-12">
      {/* Control Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter certificates"
          className="flex flex-wrap gap-1.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const count =
              opt === "All"
                ? CERTIFICATE_RECORDS.length
                : CERTIFICATE_RECORDS.filter((c) => c.group === opt).length;
            const active = filter === opt;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(opt);
                  setMobileExpanded(false);
                  setFocusedIndex(null);
                }}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm transition-colors",
                  active
                    ? "border-line-accent bg-accent/20 text-ink"
                    : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
                )}
              >
                {opt}{" "}
                <span className={active ? "text-accent-bright" : "text-ink-muted"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {mode === "float" && !reducedMotion ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/60 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink lg:inline-flex"
            >
              {paused ? (
                <Play className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              )}
              <span>{paused ? "Resume" : "Pause Drift"}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setMode((m) => (m === "float" ? "grid" : "float"))}
            className="hidden h-8 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/60 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink lg:inline-flex"
          >
            {mode === "float" ? (
              <Grid2x2 className="h-3 w-3 text-accent-bright" aria-hidden="true" />
            ) : (
              <Sparkles className="h-3 w-3 text-accent-bright" aria-hidden="true" />
            )}
            <span>{mode === "float" ? "Grid View" : "Float View"}</span>
          </button>
        </div>
      </div>

      {/* Desktop Floating Exhibition Arena */}
      {mode === "float" ? (
        <div
          className={cn(
            "relative mt-6 hidden h-[760px] w-full overflow-hidden rounded-[8px] border border-line bg-[#040711]/85 lg:block",
            (paused || reducedMotion) && "cert-arena-paused"
          )}
        >
          {/* Ambient radial spotlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 45% at 24% 34%, rgba(47,123,255,0.14), transparent 72%), radial-gradient(40% 42% at 76% 62%, rgba(139,123,255,0.14), transparent 72%), radial-gradient(50% 40% at 50% 50%, rgba(16,185,129,0.06), transparent 75%)",
            }}
          />

          {visibleCerts.map((cert, idx) => {
            const slot = ARENA_SLOTS[idx % ARENA_SLOTS.length];
            const theme = THEME_STYLES[cert.theme];
            const driftClass = `cert-drift-${idx % 4}`;
            const cardStyle = {
              left: filter === "All" ? slot.left : `${(idx % 4) * 24 + 4}%`,
              top: filter === "All" ? slot.top : `${Math.floor(idx / 4) * 32 + 12}%`,
              "--cert-rot": `${slot.rot}deg`,
              "--cert-dur": `${slot.dur}s`,
              "--cert-delay": `${slot.delay}s`,
              zIndex: 5 + (idx % 5),
            } as CSSProperties;

            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => openCert(idx)}
                style={cardStyle}
                aria-label={`Focus certificate: ${cert.title} from ${cert.issuer}`}
                className={cn(
                  "cert-card-wrap group absolute w-[205px] cursor-pointer overflow-hidden rounded-[8px] border bg-obsidian/95 text-left shadow-[0_18px_40px_rgba(0,0,0,0.62)] transition-transform duration-300 ease-out hover:scale-[1.16] hover:shadow-[0_24px_65px_rgba(47,123,255,0.34)] focus-visible:scale-[1.16] focus-visible:outline-none",
                  theme.border,
                  driftClass
                )}
              >
                <CertificatePlate cert={cert} />
                <div className="flex items-center justify-between border-t border-white/10 bg-[#060914] px-3 py-1.5">
                  <span className="truncate font-mono text-[9px] text-ink-secondary">
                    {cert.title}
                  </span>
                  <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] text-accent-bright opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    Focus ↗
                  </span>
                </div>
              </button>
            );
          })}

          <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            Hover to pause · Click any certificate to focus
          </p>
        </div>
      ) : null}

      {/* Clean Grid View (always visible on mobile/tablet, toggled on desktop) */}
      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3",
          mode === "float" ? "lg:hidden" : "lg:grid-cols-4"
        )}
      >
        {visibleCerts.map((cert, idx) => {
          const theme = THEME_STYLES[cert.theme];
          const hiddenOnMobile = !mobileExpanded && idx >= 4;
          return (
            <button
              key={cert.id}
              type="button"
              onClick={() => openCert(idx)}
              className={cn(
                "group overflow-hidden rounded-[8px] border bg-obsidian/92 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(47,123,255,0.22)] focus-visible:outline-none",
                theme.border,
                hiddenOnMobile && "hidden sm:block"
              )}
            >
              <CertificatePlate cert={cert} />
              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#060914] px-3.5 py-2.5">
                <span className="truncate text-xs font-medium text-ink">
                  {cert.title}
                </span>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-accent-bright">
                  View
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile-only Load More / Show Less button (tablet & desktop always show all) */}
      {visibleCerts.length > 4 ? (
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-accent bg-accent/14 px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-accent/24"
          >
            <span>
              {mobileExpanded
                ? "Show Less Certificates"
                : `Load More Certificates (+${visibleCerts.length - 4})`}
            </span>
          </button>
        </div>
      ) : null}

      {/* Portaled Full-Focus Certificate Lightbox */}
      {isClient
        ? createPortal(
            <AnimatePresence>
              {focusedCert && focusedIndex !== null ? (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${focusedCert.title} certificate viewer`}
                  className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-8"
                >
                  <motion.button
                    type="button"
                    aria-label="Close certificate viewer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setFocusedIndex(null)}
                    className="absolute inset-0 bg-obsidian/88 backdrop-blur-md"
                  />

                  <motion.div
                    key={focusedCert.id}
                    data-lenis-prevent
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex max-h-[92svh] w-full max-w-3xl flex-col overflow-y-auto overscroll-contain rounded-[10px] border border-line-strong bg-graphite shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-bright">
                        {focusedIndex + 1} / {visibleCerts.length} · {focusedCert.issuer}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFocusedIndex(null)}
                        aria-label="Close"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="shrink-0 bg-obsidian">
                      <CertificatePlate cert={focusedCert} large />
                    </div>

                    <div className="flex flex-col gap-3 border-t border-line bg-graphite px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-display text-lg font-medium text-ink">
                          {focusedCert.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                          {focusedCert.date}
                          {focusedCert.score ? ` · Score: ${focusedCert.score}` : ""}
                          {focusedCert.credentialId ? ` · ID: ${focusedCert.credentialId}` : ""}
                        </p>
                        {focusedCert.notes ? (
                          <p className="mt-1 text-xs text-ink-muted">
                            {focusedCert.notes}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setFocusedIndex(
                              (focusedIndex - 1 + visibleCerts.length) %
                                visibleCerts.length
                            )
                          }
                          aria-label="Previous certificate"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFocusedIndex((focusedIndex + 1) % visibleCerts.length)
                          }
                          aria-label="Next certificate"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </div>
  );
}
