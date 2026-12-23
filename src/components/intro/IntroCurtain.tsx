"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STORAGE_KEY = "ay_intro_seen_v1";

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
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const duration = 950;
    let rafId = 0;
    let closeTimeout = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve for crisp odometer feel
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
      if (event.key === "Escape" || event.key === "Enter") {
        dismiss();
      }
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
          aria-label="Loading portfolio experience"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-obsidian px-6 py-8 sm:px-12 sm:py-10"
        >
          {/* Top hairline meta */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
              {PROFILE.shortName} / System Core
            </span>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-line-accent hover:text-ink"
            >
              Skip
            </button>
          </div>

          {/* Center thin editorial progress rule */}
          <div className="mx-auto w-full max-w-md">
            <div className="relative h-px w-full overflow-hidden bg-line">
              <div
                className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Initializing Workspace
            </p>
          </div>

          {/* Bottom odometer readout */}
          <div className="flex items-end justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {PROFILE.name}
            </span>
            <span className="font-mono text-2xl tabular-nums tracking-[-0.02em] text-ink sm:text-3xl">
              {String(progress).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
