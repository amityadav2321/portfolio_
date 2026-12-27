"use client";

import { useSyncExternalStore } from "react";
import { worldState } from "@/lib/worldState";

export type ThemeMode = "dark" | "light";

const listeners = new Set<() => void>();

function readCurrentTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerTheme(): ThemeMode {
  return "dark";
}

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function setTheme(next: ThemeMode): void {
  if (typeof document === "undefined") return;
  if (next === "light") {
    document.documentElement.dataset.theme = "light";
  } else {
    delete document.documentElement.dataset.theme;
  }
  worldState.theme = next;
  notify();
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = readCurrentTheme() === "light" ? "dark" : "light";
  setTheme(next);
  return next;
}

export function syncWorldThemeOnMount(): void {
  worldState.theme = readCurrentTheme();
}

export function useTheme(): ThemeMode {
  return useSyncExternalStore(subscribeTheme, readCurrentTheme, getServerTheme);
}
