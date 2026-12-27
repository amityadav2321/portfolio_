"use client";

import { Component, Suspense, useCallback, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useTheme } from "@/lib/themeStore";
import { AtmosphereRig } from "@/scene/AtmosphereRig";
import { MirrorFloor } from "@/scene/MirrorFloor";
import { WorldDirector } from "@/scene/WorldDirector";
import { AtriumCore } from "@/scene/chambers/AtriumCore";
import { LayerTower } from "@/scene/chambers/LayerTower";
import { TimelineColonnade } from "@/scene/chambers/TimelineColonnade";
import { SkillsAmphitheater } from "@/scene/chambers/SkillsAmphitheater";
import { HorizonBeacon } from "@/scene/chambers/HorizonBeacon";
import { ProjectChambers } from "@/scene/projects/ProjectChambers";
import { ArchitecturalFallback } from "@/scene/fallback/ArchitecturalFallback";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function SceneCanvas() {
  const webglSupported = useWebGLSupport();
  const tier = useDeviceTier();
  const reducedMotion = useReducedMotion();
  const isLight = useTheme() === "light";
  const [contextLost, setContextLost] = useState(false);

  const maxDpr = tier === "high" ? 1.75 : tier === "medium" ? 1.3 : 1.0;
  const [dpr, setDpr] = useState<number>(maxDpr);

  const handleCreated = useCallback((state: { gl: THREE.WebGLRenderer }) => {
    const dom = state.gl.domElement;
    const onLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    dom.addEventListener("webglcontextlost", onLost, false);
    dom.addEventListener("webglcontextrestored", onRestored, false);
  }, []);

  if (!webglSupported || contextLost) {
    return <ArchitecturalFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<ArchitecturalFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
      >
        <Canvas
          dpr={[1, Math.min(dpr, maxDpr)]}
          camera={{ fov: 44, near: 0.2, far: 140, position: [0.8, 2.6, 12.2] }}
          gl={{
            antialias: tier !== "low",
            powerPreference: "high-performance",
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.16,
          }}
          onCreated={handleCreated}
        >
          <PerformanceMonitor
            onDecline={() => setDpr(1.0)}
            onIncline={() => setDpr(maxDpr)}
          />
          <Suspense fallback={null}>
            <AtmosphereRig tier={tier} reducedMotion={reducedMotion} />
            <WorldDirector reducedMotion={reducedMotion} />
            <MirrorFloor tier={tier} />
            <AtriumCore reducedMotion={reducedMotion} />
            <LayerTower reducedMotion={reducedMotion} />
            <TimelineColonnade />
            <SkillsAmphitheater reducedMotion={reducedMotion} />
            <ProjectChambers reducedMotion={reducedMotion} />
            <HorizonBeacon reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>

        {/* Localized edge vignette — plus soft daylight veil in light mode so dark 3D pillars recede elegantly */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: isLight
              ? "radial-gradient(90% 85% at 58% 45%, rgba(241,245,251,0.16) 0%, rgba(241,245,251,0.34) 65%, rgba(241,245,251,0.58) 100%)"
              : "radial-gradient(90% 85% at 58% 45%, rgba(4,6,11,0.0) 0%, rgba(4,6,11,0.18) 65%, rgba(4,6,11,0.52) 100%)",
          }}
        />
      </div>
    </SceneErrorBoundary>
  );
}
