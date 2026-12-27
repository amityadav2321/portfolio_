import type { ProjectSculptureId, SectionId } from "@/types/portfolio";
import { scrollStore } from "@/lib/scrollStore";

export interface ChamberMood {
  accent: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  beamOpacity: number;
}

export const PROJECT_MOODS: Record<ProjectSculptureId, ChamberMood> = {
  knowledgeos: {
    accent: "#5da8ff",
    fog: "#050912",
    fogNear: 11,
    fogFar: 29,
    beamOpacity: 0.24,
  },
  devpilot: {
    accent: "#2f7bff",
    fog: "#050814",
    fogNear: 10,
    fogFar: 28,
    beamOpacity: 0.26,
  },
  connectify: {
    accent: "#6e9eff",
    fog: "#070a13",
    fogNear: 11,
    fogFar: 30,
    beamOpacity: 0.22,
  },
  callnix: {
    accent: "#4cc9f0",
    fog: "#050b12",
    fogNear: 11,
    fogFar: 30,
    beamOpacity: 0.22,
  },
};

export const SECTION_MOODS: Record<SectionId, ChamberMood> = {
  hero: {
    accent: "#2f7bff",
    fog: "#04060b",
    fogNear: 13,
    fogFar: 33,
    beamOpacity: 0.28,
  },
  about: {
    accent: "#4a93ff",
    fog: "#050913",
    fogNear: 12,
    fogFar: 31,
    beamOpacity: 0.2,
  },
  mindset: {
    accent: "#8b7bff",
    fog: "#060814",
    fogNear: 12,
    fogFar: 31,
    beamOpacity: 0.2,
  },
  experience: {
    accent: "#8aa8d6",
    fog: "#070a10",
    fogNear: 11,
    fogFar: 32,
    beamOpacity: 0.16,
  },
  skills: {
    accent: "#3b8aff",
    fog: "#050811",
    fogNear: 12,
    fogFar: 30,
    beamOpacity: 0.22,
  },
  projects: {
    accent: "#5da8ff",
    fog: "#050912",
    fogNear: 11,
    fogFar: 29,
    beamOpacity: 0.24,
  },
  repos: {
    accent: "#4cc9f0",
    fog: "#050811",
    fogNear: 12,
    fogFar: 31,
    beamOpacity: 0.19,
  },
  achievements: {
    accent: "#8b7bff",
    fog: "#060916",
    fogNear: 12,
    fogFar: 32,
    beamOpacity: 0.18,
  },
  contact: {
    accent: "#6ea8ff",
    fog: "#080d18",
    fogNear: 15,
    fogFar: 42,
    beamOpacity: 0.2,
  },
};

/**
 * Shared mutable world state read directly inside R3F useFrame()
 * for silky 60fps spline choreography with zero React re-renders.
 */
export interface WorldState {
  skillCluster: number | null;
  commandOpen: boolean;
  audioEnabled: boolean;
  theme: "dark" | "light";
}

export const worldState: WorldState = {
  skillCluster: null,
  commandOpen: false,
  audioEnabled: false,
  theme: "dark",
};

type BoolListener = (value: boolean) => void;
const commandListeners = new Set<BoolListener>();

export function setSkillCluster(index: number | null): void {
  worldState.skillCluster = index;
}

export function setCommandPaletteOpen(open: boolean): void {
  worldState.commandOpen = open;
  commandListeners.forEach((fn) => fn(open));
}

export function subscribeCommandPalette(fn: BoolListener): () => void {
  commandListeners.add(fn);
  return () => {
    commandListeners.delete(fn);
  };
}

export function getActiveMood(): ChamberMood {
  if (scrollStore.activeSection === "projects" && scrollStore.activeProject) {
    const known = PROJECT_MOODS[scrollStore.activeProject as ProjectSculptureId];
    if (known) return known;
  }
  return SECTION_MOODS[scrollStore.activeSection] ?? SECTION_MOODS.hero;
}
