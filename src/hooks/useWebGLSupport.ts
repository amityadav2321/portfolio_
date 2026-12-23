"use client";

import { useSyncExternalStore } from "react";

let cachedSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedSupport !== null) return cachedSupport;
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    cachedSupport = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const loseExt = gl.getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
  } catch {
    cachedSupport = false;
  }

  return cachedSupport;
}

function subscribe() {
  return () => {};
}

function getServerSnapshot() {
  return false;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribe, checkWebGLSupport, getServerSnapshot);
}
