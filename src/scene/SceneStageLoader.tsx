"use client";

import dynamic from "next/dynamic";
import { ArchitecturalFallback } from "@/scene/fallback/ArchitecturalFallback";

const SceneCanvas = dynamic(() => import("@/scene/SceneCanvas"), {
  ssr: false,
  loading: () => <ArchitecturalFallback />,
});

export function SceneStageLoader() {
  return <SceneCanvas />;
}
