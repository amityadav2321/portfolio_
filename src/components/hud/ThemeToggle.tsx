"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { syncWorldThemeOnMount, toggleTheme, useTheme } from "@/lib/themeStore";
import { proceduralAudio } from "@/lib/proceduralAudio";

export function ThemeToggle() {
  const theme = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    syncWorldThemeOnMount();
  }, []);

  const handleClick = () => {
    const next = toggleTheme();
    proceduralAudio.playChime(next === "light" ? 659.25 : 392, 0.04);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isLight}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-obsidian/55 text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink"
    >
      {isLight ? (
        <Moon className="h-3.5 w-3.5 text-accent-bright" aria-hidden="true" />
      ) : (
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
