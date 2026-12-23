import type { ProjectSculptureId, SectionId } from "@/types/portfolio";

/**
 * Mutable scroll and scene store read directly by R3F's useFrame()
 * to avoid triggering React re-renders on every scroll tick.
 */
export interface ScrollStoreState {
  progress: number;
  velocity: number;
  activeSection: SectionId;
  activeProject: ProjectSculptureId | null;
  highlightedLayer: number | null;
  pointerX: number;
  pointerY: number;
}

type SectionListener = (section: SectionId) => void;
type ProjectListener = (project: ProjectSculptureId | null) => void;

export const scrollStore: ScrollStoreState = {
  progress: 0,
  velocity: 0,
  activeSection: "hero",
  activeProject: null,
  highlightedLayer: null,
  pointerX: 0,
  pointerY: 0,
};

const sectionListeners = new Set<SectionListener>();
const projectListeners = new Set<ProjectListener>();

export function setHighlightedLayer(layer: number | null): void {
  scrollStore.highlightedLayer = layer;
}

export function setActiveProject(project: ProjectSculptureId | null): void {
  if (scrollStore.activeProject === project) return;
  scrollStore.activeProject = project;
  projectListeners.forEach((listener) => listener(project));
}

export function subscribeActiveProject(listener: ProjectListener): () => void {
  projectListeners.add(listener);
  return () => {
    projectListeners.delete(listener);
  };
}

export function setActiveSection(section: SectionId): void {
  if (scrollStore.activeSection === section) return;
  scrollStore.activeSection = section;
  sectionListeners.forEach((listener) => listener(section));
}

export function subscribeActiveSection(listener: SectionListener): () => void {
  sectionListeners.add(listener);
  return () => {
    sectionListeners.delete(listener);
  };
}
