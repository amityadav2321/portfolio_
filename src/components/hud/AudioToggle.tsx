"use client";

import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { worldState } from "@/lib/worldState";
import { cn } from "@/lib/utils";

export function AudioToggle() {
  const [enabled, setEnabled] = useState(false);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    worldState.audioEnabled = next;
    proceduralAudio.setEnabled(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute ambient sound" : "Enable ambient sound"}
      title={enabled ? "Ambient sound ON" : "Ambient sound OFF"}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
        enabled
          ? "border-line-accent bg-accent/15 text-accent-bright"
          : "border-line-strong text-ink-secondary hover:border-line-accent hover:text-ink"
      )}
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
