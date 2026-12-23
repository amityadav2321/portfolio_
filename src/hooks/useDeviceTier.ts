"use client";

import { useEffect, useState } from "react";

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

/**
 * Debounced device-tier hook that only triggers a React update
 * when the classified tier actually changes — preventing WebGL
 * canvas thrash or stalls during live viewport resizing.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>(() =>
    typeof window === "undefined" ? "medium" : computeDeviceTier()
  );

  useEffect(() => {
    let timeoutId = 0;

    const handleResize = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const next = computeDeviceTier();
        setTier((prev) => (prev === next ? prev : next));
      }, 220);
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      const next = computeDeviceTier();
      setTier((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return tier;
}
