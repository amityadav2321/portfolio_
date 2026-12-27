"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HOLD_DURATION_MS = 3000;
const OPENING_DURATION_MS = 1000;
const SKIP_OPENING_DURATION_MS = 900;

const STATUS_PHASES = [
  "Initializing Architecture",
  "Calibrating 3D Chambers",
  "Mounting Projects & Credentials",
  "Entering Experience",
];

// Client-only in-memory flag: resets on every full page load/reload so the
// intro reliably plays every time the site loads, while skipping replays
// during SPA back-navigation from /projects/[slug].
let playedInClientDocument = false;

function subscribeNoop() {
  return () => {};
}

function getClientShouldShow(): boolean {
  return !playedInClientDocument;
}

function getServerShouldShow(): boolean {
  return true;
}

type IntroPhase = "loading" | "opening" | "done";

/**
 * High-contrast twin metallic vault doors (3.0s hold + 1.0s silky GPU-composited
 * left/right door opening). Bright inner rails travel with each door over the
 * unobstructed live 3D AtriumCore, making the opening unmistakably visible.
 */
export function IntroCurtain() {
  const reducedMotion = useReducedMotion();
  const shouldShow = useSyncExternalStore(
    subscribeNoop,
    getClientShouldShow,
    getServerShouldShow
  );

  const [phase, setPhase] = useState<IntroPhase>("loading");
  const [statusIndex, setStatusIndex] = useState(0);
  const [fastExit, setFastExit] = useState(false);
  const finishTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const openingStartedRef = useRef(false);

  const isOpening = phase === "opening";
  const active = !reducedMotion && (isOpening || (shouldShow && phase !== "done"));

  const triggerOpen = useCallback((fast: boolean) => {
    if (openingStartedRef.current) return;
    openingStartedRef.current = true;

    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    const exitMs = fast ? SKIP_OPENING_DURATION_MS : OPENING_DURATION_MS;
    setFastExit(fast);
    setPhase("opening");
    document.body.style.overflow = "";

    // Mark as played ONLY AFTER the doors finish sliding completely open
    finishTimerRef.current = window.setTimeout(() => {
      playedInClientDocument = true;
      setPhase("done");
    }, exitMs + 80);
  }, []);

  useEffect(() => {
    if (!shouldShow || reducedMotion) return;

    document.body.style.overflow = "hidden";

    const statusTimer = window.setInterval(() => {
      setStatusIndex((prev) =>
        prev < STATUS_PHASES.length - 1 ? prev + 1 : prev
      );
    }, Math.floor(HOLD_DURATION_MS / STATUS_PHASES.length));

    holdTimerRef.current = window.setTimeout(() => {
      triggerOpen(false);
    }, HOLD_DURATION_MS);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        triggerOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.clearInterval(statusTimer);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [shouldShow, reducedMotion, triggerOpen]);

  if (!active) return null;

  const doorMs = fastExit ? SKIP_OPENING_DURATION_MS : OPENING_DURATION_MS;
  const doorTransition = `transform ${doorMs}ms cubic-bezier(0.26, 0.86, 0.32, 1)`;
  const contentTransition =
    "opacity 360ms ease-out, transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing AMIT.EXE"
      data-keep-dark="true"
      className={`fixed inset-0 z-[130] overflow-hidden ${
        isOpening ? "pointer-events-none" : ""
      }`}
    >
      {/* LEFT METALLIC VAULT DOOR (high-contrast slate-navy vs #03050a hero behind) */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 will-change-transform"
        style={{
          transform: isOpening ? "translate3d(-102%, 0, 0)" : "translate3d(0, 0, 0)",
          transition: doorTransition,
          background:
            "linear-gradient(90deg, #060a14 0%, #0d1527 65%, #13203d 100%)",
          borderRight: "2px solid rgba(100,165,255,0.95)",
          boxShadow:
            "16px 0 54px rgba(47,123,255,0.48), inset -28px 0 64px rgba(47,123,255,0.16)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 47px, rgba(148,184,255,0.09) 48px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-blue-400/25 via-sky-200 to-indigo-400/25 shadow-[0_0_26px_rgba(100,165,255,0.98)]"
        />
      </div>

      {/* RIGHT METALLIC VAULT DOOR */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
        style={{
          transform: isOpening ? "translate3d(102%, 0, 0)" : "translate3d(0, 0, 0)",
          transition: doorTransition,
          background:
            "linear-gradient(270deg, #060a14 0%, #0d1527 65%, #13203d 100%)",
          borderLeft: "2px solid rgba(139,123,255,0.92)",
          boxShadow:
            "-16px 0 54px rgba(139,123,255,0.42), inset 28px 0 64px rgba(139,123,255,0.14)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 47px, rgba(167,150,255,0.09) 48px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-indigo-400/25 via-violet-200 to-blue-400/25 shadow-[0_0_26px_rgba(139,123,255,0.94)]"
        />
      </div>

      {/* Foreground HUD overlay — gently lifts/fades as twin doors sweep apart */}
      <div
        className="relative z-20 flex h-full flex-col justify-between px-6 py-8 sm:px-12"
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? "scale(1.06)" : "scale(1)",
          transition: contentTransition,
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-line-accent/80 bg-obsidian/70 font-mono text-[10px] font-medium tracking-[0.08em] text-ink backdrop-blur-sm">
              {PROFILE.shortName}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-bright">
              AMIT.EXE
            </span>
          </div>

          <button
            type="button"
            onClick={() => triggerOpen(true)}
            className="rounded-full border border-line-strong bg-obsidian/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink"
          >
            Skip
          </button>
        </div>

        {/* Center identity + rotating diamond emblem + progress bar */}
        <div className="mx-auto w-full max-w-lg text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-obsidian/80 ring-1 ring-accent-bright/40 backdrop-blur-sm"
            aria-hidden="true"
          >
            <svg viewBox="0 0 64 64" className="h-12 w-12 text-accent-bright" fill="none">
              <motion.circle
                cx="32"
                cy="32"
                r="26"
                stroke="rgba(100,165,255,0.38)"
                strokeWidth="1"
                strokeDasharray="6 6"
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                style={{ originX: "32px", originY: "32px" }}
              />
              <polygon
                points="32,12 50,32 32,52 14,32"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="rgba(47,123,255,0.22)"
              />
              <circle cx="32" cy="32" r="2.6" fill="#dcebff" />
            </svg>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12, letterSpacing: "0.06em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "-0.03em" }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display-tight text-[clamp(2.25rem,5.5vw,3.75rem)] font-medium leading-none text-ink drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          >
            {PROFILE.name}
          </motion.p>

          <AnimatePresence mode="wait">
            <motion.p
              key={statusIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.26em] text-ink/85"
            >
              {STATUS_PHASES[statusIndex]}
            </motion.p>
          </AnimatePresence>

          {/* Real 2.9s sweep bar matching the exact hold duration */}
          <div className="mx-auto mt-7 w-full max-w-xs">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: fastExit ? 0.15 : 2.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-left bg-gradient-to-r from-accent via-accent-bright to-accent-violet shadow-[0_0_14px_rgba(100,165,255,0.9)]"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-secondary">
              <span>00 / Entry Portal</span>
              <span>Press ESC to skip</span>
            </div>
          </div>
        </div>

        {/* Bottom metadata */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            {PROFILE.positioning}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-bright"
              aria-hidden="true"
            />
            <span>{PROFILE.location ?? "India"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
