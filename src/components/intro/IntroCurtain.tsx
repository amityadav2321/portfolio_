"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STORAGE_KEY = "ay_intro_seen_v2";

function subscribeNoop() {
  return () => {};
}

function getShouldShowIntroSnapshot(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}

function getServerIntroSnapshot(): boolean {
  return false;
}

/**
 * Cinematic monumental gate-parting intro (< 1.15s, skippable, once per tab).
 * Opens vertically like basalt atrium doors revealing the live 3D world beneath.
 */
export function IntroCurtain() {
  const reducedMotion = useReducedMotion();
  const canShow = useSyncExternalStore(
    subscribeNoop,
    getShouldShowIntroSnapshot,
    getServerIntroSnapshot
  );
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  const visible = canShow && !reducedMotion && !dismissed;

  const dismiss = useCallback(() => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const duration = 1050;
    let rafId = 0;
    let closeTimeout = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimeout = window.setTimeout(dismiss, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimeout);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-label="Entering AMIT.EXE"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[130] flex flex-col justify-between bg-obsidian"
        >
          {/* Upper basalt aperture shutter */}
          <motion.div
            exit={{ y: "-100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
            className="flex flex-1 flex-col justify-between border-b border-accent/40 bg-obsidian px-6 pt-8 pb-6 sm:px-12"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-bright">
                AMIT.EXE
              </span>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink"
              >
                Skip
              </button>
            </div>
            <div className="mx-auto w-full max-w-md text-center">
              <p className="font-display-tight text-2xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
                {PROFILE.name}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-ink-muted">
                Entering Infinite Architecture
              </p>
            </div>
          </motion.div>

          {/* Lower basalt aperture shutter */}
          <motion.div
            exit={{ y: "100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
            className="flex flex-1 flex-col justify-between border-t border-accent/40 bg-obsidian px-6 pt-6 pb-8 sm:px-12"
          >
            <div className="mx-auto w-full max-w-md">
              <div className="relative h-px w-full overflow-hidden bg-line">
                <div
                  className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {PROFILE.positioning}
              </span>
              <span className="font-mono text-2xl tabular-nums text-ink sm:text-3xl">
                {String(progress).padStart(3, "0")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
