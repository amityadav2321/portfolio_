"use client";

import { Component, Suspense, useCallback, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { LightingRig } from "@/scene/LightingRig";
import { SceneDirector } from "@/scene/SceneDirector";
import { MonolithCore } from "@/scene/core/MonolithCore";
import { AmbientGrid } from "@/scene/core/AmbientGrid";
import { ProjectSculptures } from "@/scene/sculptures/ProjectSculptures";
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
  const [contextLost, setContextLost] = useState(false);

  const maxDpr = tier === "high" ? 1.75 : tier === "medium" ? 1.35 : 1.0;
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
          camera={{ fov: 38, near: 0.1, far: 60, position: [0, 0.55, 7.3] }}
          gl={{
            antialias: tier !== "low",
            powerPreference: "high-performance",
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={handleCreated}
        >
          <PerformanceMonitor
            onDecline={() => setDpr(1.0)}
            onIncline={() => setDpr(maxDpr)}
          />
          <Suspense fallback={null}>
            <LightingRig lowTier={tier === "low"} />
            <SceneDirector reducedMotion={reducedMotion} />
            <MonolithCore reducedMotion={reducedMotion} />
            <ProjectSculptures reducedMotion={reducedMotion} />
            <AmbientGrid tier={tier} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>

        {/* Subtle editorial scrim ensuring crisp Hero text contrast across desktop & tablet */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,7,10,0.84) 0%, rgba(6,7,10,0.52) 44%, rgba(6,7,10,0.08) 78%, rgba(6,7,10,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "radial-gradient(85% 60% at 50% 48%, rgba(6,7,10,0.44) 0%, rgba(6,7,10,0.72) 100%)",
          }}
        />
      </div>
    </SceneErrorBoundary>
  );
}
