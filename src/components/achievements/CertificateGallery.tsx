"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  MoveHorizontal,
  Pause,
  Play,
  ShieldCheck,
  X,
  ZoomIn,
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
  const [mode, setMode] = useState<"marquee" | "grid">("marquee");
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

  // Split evenly into two opposing infinite rows when viewing the full set
  const useMarquee = mode === "marquee" && filter === "All";
  const rowSplitIndex = Math.ceil(visibleCerts.length / 2);
  const rowOne = visibleCerts.slice(0, rowSplitIndex).map((cert, i) => ({ cert, idx: i }));
  const rowTwo = visibleCerts
    .slice(rowSplitIndex)
    .map((cert, i) => ({ cert, idx: rowSplitIndex + i }));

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
          {useMarquee && !reducedMotion ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/60 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink sm:inline-flex"
            >
              {paused ? (
                <Play className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              )}
              <span>{paused ? "Resume" : "Pause"}</span>
            </button>
          ) : null}

          {filter === "All" ? (
            <button
              type="button"
              onClick={() => setMode((m) => (m === "marquee" ? "grid" : "marquee"))}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/60 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink sm:inline-flex"
            >
              {mode === "marquee" ? (
                <Grid2x2 className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              ) : (
                <MoveHorizontal className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              )}
              <span>{mode === "marquee" ? "Grid View" : "Flow View"}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Tablet & Desktop: Two Opposing Infinite Scrolling Certificate Rows */}
      {useMarquee ? (
        <div
          className={cn(
            "relative mt-7 hidden overflow-hidden rounded-[10px] border border-line bg-[#040711]/82 py-7 sm:block",
            (paused || reducedMotion) && "cert-marquee-paused"
          )}
        >
          {/* Ambient radial spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(48% 55% at 18% 30%, rgba(47,123,255,0.1), transparent 72%), radial-gradient(48% 55% at 82% 72%, rgba(139,123,255,0.1), transparent 72%)",
            }}
          />

          {/* Soft obsidian edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[#040711] to-transparent lg:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#040711] to-transparent lg:w-28"
          />

          <div className="relative z-10 flex flex-col gap-5">
            {/* ROW 1 — Left → Right */}
            <div className="cert-marquee-row overflow-hidden py-1.5">
              <div className="cert-marquee-track cert-marquee-ltr flex w-max">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-stretch gap-5 pr-5"
                  >
                    {rowOne.map(({ cert, idx }) => {
                      const theme = THEME_STYLES[cert.theme];
                      return (
                        <button
                          key={`${dup}-${cert.id}`}
                          type="button"
                          tabIndex={dup === 1 ? -1 : 0}
                          onClick={() => openCert(idx)}
                          aria-label={`Zoom certificate: ${cert.title} from ${cert.issuer}`}
                          className={cn(
                            "group relative w-[250px] shrink-0 overflow-hidden rounded-[8px] border bg-obsidian/95 text-left shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:border-line-accent hover:shadow-[0_20px_50px_rgba(47,123,255,0.3)] focus-visible:outline-none md:w-[272px] lg:w-[292px]",
                            theme.border
                          )}
                        >
                          <div className="relative">
                            <CertificatePlate cert={cert} />
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/45 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-line-accent/70 bg-obsidian/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                                <ZoomIn className="h-3.5 w-3.5 text-accent-bright" aria-hidden="true" />
                                <span>Zoom</span>
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#060914] px-3.5 py-2.5">
                            <div className="min-w-0">
                              <span className="block truncate text-xs font-medium text-ink">
                                {cert.title}
                              </span>
                              <span className="block truncate font-mono text-[9.5px] text-ink-muted">
                                {cert.issuer}
                              </span>
                            </div>
                            <ZoomIn
                              className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-accent-bright"
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* ROW 2 — Right → Left */}
            <div className="cert-marquee-row overflow-hidden py-1.5">
              <div className="cert-marquee-track cert-marquee-rtl flex w-max">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-stretch gap-5 pr-5"
                  >
                    {rowTwo.map(({ cert, idx }) => {
                      const theme = THEME_STYLES[cert.theme];
                      return (
                        <button
                          key={`${dup}-${cert.id}`}
                          type="button"
                          tabIndex={dup === 1 ? -1 : 0}
                          onClick={() => openCert(idx)}
                          aria-label={`Zoom certificate: ${cert.title} from ${cert.issuer}`}
                          className={cn(
                            "group relative w-[250px] shrink-0 overflow-hidden rounded-[8px] border bg-obsidian/95 text-left shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:border-line-accent hover:shadow-[0_20px_50px_rgba(139,123,255,0.28)] focus-visible:outline-none md:w-[272px] lg:w-[292px]",
                            theme.border
                          )}
                        >
                          <div className="relative">
                            <CertificatePlate cert={cert} />
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/45 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-line-accent/70 bg-obsidian/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                                <ZoomIn className="h-3.5 w-3.5 text-accent-bright" aria-hidden="true" />
                                <span>Zoom</span>
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#060914] px-3.5 py-2.5">
                            <div className="min-w-0">
                              <span className="block truncate text-xs font-medium text-ink">
                                {cert.title}
                              </span>
                              <span className="block truncate font-mono text-[9.5px] text-ink-muted">
                                {cert.issuer}
                              </span>
                            </div>
                            <ZoomIn
                              className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-accent-bright"
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="relative z-20 mt-5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            Hover a row to pause · Click any certificate to zoom
          </p>
        </div>
      ) : null}

      {/* Clean Grid View (mobile default with 4-card cap + Load More; tablet/desktop when filtered or toggled to Grid View) */}
      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
          useMarquee && "sm:hidden"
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
                  Zoom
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
