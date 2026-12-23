"use client";

import { useSyncExternalStore } from "react";

export type DeviceTier = "high" | "medium" | "low";

function computeDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "medium";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return "low";

  const isNarrow = window.innerWidth < 768;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const navWithMemory = navigator as Navigator & { deviceMemory?: number };
  const memory = navWithMemory.deviceMemory ?? 8;

  if (cores <= 2 || memory <= 2) return "low";
  if (isNarrow || isCoarse || cores <= 4 || memory <= 4) return "medium";
  return "high";
}

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getServerSnapshot(): DeviceTier {
  return "medium";
}

export function useDeviceTier(): DeviceTier {
  return useSyncExternalStore(subscribe, computeDeviceTier, getServerSnapshot);
}
