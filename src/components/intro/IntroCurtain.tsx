"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STORAGE_KEY = "ay_intro_seen_v3";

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
 * Short, honest architectural aperture reveal (< 0.85s, zero fake progress %,
 * skippable immediately, once per tab session, bypassed for reduced motion).
 */
export function IntroCurtain() {
  const reducedMotion = useReducedMotion();
  const canShow = useSyncExternalStore(
    subscribeNoop,
    getShouldShowIntroSnapshot,
    getServerIntroSnapshot
  );
  const [dismissed, setDismissed] = useState(false);

  const visible = canShow && !reducedMotion && !dismissed;

  const dismiss = useCallback(() => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(dismiss, 780);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-label="Initializing AMIT.EXE"
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[130] flex flex-col justify-between bg-obsidian"
        >
          {/* Upper aperture door */}
          <motion.div
            exit={{ y: "-100%", transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
            className="flex flex-1 flex-col justify-between border-b border-accent/45 bg-obsidian px-6 pt-8 pb-6 sm:px-12"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-bright">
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
                Initializing Experience
              </p>
            </div>
          </motion.div>

          {/* Lower aperture door */}
          <motion.div
            exit={{ y: "100%", transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
            className="flex flex-1 flex-col justify-between border-t border-accent-violet/35 bg-obsidian px-6 pt-6 pb-8 sm:px-12"
          >
            <div className="mx-auto h-px w-full max-w-sm overflow-hidden bg-line">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full bg-gradient-to-r from-transparent via-accent-bright to-accent-violet"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                {PROFILE.positioning}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" aria-hidden="true" />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
