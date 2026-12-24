"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/data/projects";
import { createProjectTexture } from "@/scene/gallery/projectArtwork";
import type { ProjectItem, ProjectSculptureId } from "@/types/portfolio";

interface ProjectGalleryCanvasProps {
  selectedSlug: ProjectSculptureId;
  onHoverChange: (slug: ProjectSculptureId | null) => void;
  onSelect: (project: ProjectItem) => void;
  active: boolean;
}

interface ExhibitTransform {
  pos: [number, number, number];
  rot: [number, number, number];
  accent: string;
}

const EXHIBIT_LAYOUT: ExhibitTransform[] = [
  { pos: [-3.15, 0.55, 0.65], rot: [0.04, 0.24, -0.02], accent: "#5da8ff" },
  { pos: [-1.02, -0.35, -0.45], rot: [-0.03, 0.1, 0.015], accent: "#2f7bff" },
  { pos: [1.08, 0.42, 0.25], rot: [0.02, -0.14, -0.015], accent: "#8b7bff" },
  { pos: [3.2, -0.4, -0.35], rot: [-0.02, -0.26, 0.02], accent: "#4cc9f0" },
];

function ExhibitCard({
  project,
  layout,
  index,
  isHovered,
  isFocused,
  onHover,
  onClick,
}: {
  project: ProjectItem;
  layout: ExhibitTransform;
  index: number;
  isHovered: boolean;
  isFocused: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useMemo(() => createProjectTexture(project), [project]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const g = groupRef.current;
    if (!g) return;

    const active = isHovered || isFocused;
    const floatY = Math.sin(t * 0.65 + index * 1.35) * 0.09;

    const targetZ = layout.pos[2] + (isHovered ? 1.35 : isFocused ? 0.55 : 0);
    const targetScale = isHovered ? 1.12 : isFocused ? 1.03 : 0.96;
    const targetRotY =
      (active ? state.pointer.x * 0.16 : layout.rot[1]) +
      (isHovered ? 0 : Math.sin(t * 0.35 + index) * 0.025);
    const targetRotX = active ? -state.pointer.y * 0.08 : layout.rot[0];

    g.position.x = THREE.MathUtils.damp(g.position.x, layout.pos[0], 4.5, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, layout.pos[1] + floatY, 4.0, dt);
    g.position.z = THREE.MathUtils.damp(g.position.z, targetZ, 4.8, dt);

    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRotY, 4.5, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetRotX, 4.5, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, active ? 0 : layout.rot[2], 4.5, dt);

    const s = THREE.MathUtils.damp(g.scale.x, targetScale, 5.2, dt);
    g.scale.setScalar(s);
  });

  return (
    <group
      ref={groupRef}
      position={layout.pos}
      rotation={layout.rot}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHover(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
        onHover(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Physical anodized backing slab */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[2.56, 1.62, 0.1]} />
        <meshStandardMaterial
          color="#0a1020"
          metalness={0.9}
          roughness={0.22}
          emissive={isHovered ? layout.accent : "#0b1730"}
          emissiveIntensity={isHovered ? 0.55 : 0.12}
        />
        <Edges
          threshold={15}
          color={isHovered || isFocused ? layout.accent : "#334766"}
          scale={1.006}
        />
      </mesh>

      {/* High-res bespoke artwork front face */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.46, 1.54]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#0b1528" />
        )}
      </mesh>

      {/* Subtle hover back-halo */}
      {isHovered ? (
        <mesh position={[0, 0, -0.18]}>
          <planeGeometry args={[2.86, 1.92]} />
          <meshBasicMaterial
            color={layout.accent}
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ) : null}
    </group>
  );
}

function GalleryRig({ hoveredSlug }: { hoveredSlug: ProjectSculptureId | null }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const hoveredIdx = PROJECTS.findIndex((p) => p.slug === hoveredSlug);
    const focusX = hoveredIdx >= 0 ? EXHIBIT_LAYOUT[hoveredIdx].pos[0] * 0.24 : 0;
    const focusY = hoveredIdx >= 0 ? EXHIBIT_LAYOUT[hoveredIdx].pos[1] * 0.22 : 0.15;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, focusX + state.pointer.x * 0.45, 3.0, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, focusY + state.pointer.y * 0.25, 3.0, dt);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, hoveredIdx >= 0 ? 5.9 : 6.7, 3.0, dt);
    cam.lookAt(focusX * 0.55, 0, 0);
  });

  return null;
}

export default function ProjectGalleryCanvas({
  selectedSlug,
  onHoverChange,
  onSelect,
  active,
}: ProjectGalleryCanvasProps) {
  const [hoveredSlug, setHoveredSlug] = useState<ProjectSculptureId | null>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div className="relative h-[460px] w-full overflow-hidden border border-line bg-obsidian/55 backdrop-blur-[2px] lg:h-[520px]">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.65]}
        camera={{ fov: 39, near: 0.1, far: 40, position: [0, 0.15, 6.7] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <ambientLight intensity={0.65} color="#a8c2f0" />
        <directionalLight position={[5, 6, 8]} intensity={1.8} color="#f0f5ff" />
        <directionalLight position={[-6, -2, 3]} intensity={0.95} color="#8b7bff" />

        <Environment resolution={128} frames={1} environmentIntensity={0.75}>
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#64a5ff"
            scale={[10, 2, 1]}
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#8b7bff"
            scale={[2, 8, 1]}
            position={[6, 0, 0]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </Environment>

        <GalleryRig hoveredSlug={hoveredSlug} />

        {PROJECTS.map((project, idx) => (
          <ExhibitCard
            key={project.slug}
            project={project}
            layout={EXHIBIT_LAYOUT[idx]}
            index={idx}
            isHovered={hoveredSlug === project.slug}
            isFocused={selectedSlug === project.slug}
            onHover={(h) => {
              const next = h ? (project.slug as ProjectSculptureId) : null;
              setHoveredSlug(next);
              onHoverChange(next);
            }}
            onClick={() => onSelect(project)}
          />
        ))}
      </Canvas>

      {/* Minimal gallery HUD caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian/85 to-transparent px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
        <span>Hover exhibit to bring forward · Click to inspect</span>
        <span className="text-accent-bright">
          {hoveredSlug ? `${hoveredSlug.toUpperCase()} — EXPLORE ↗` : "4 FLOATING EXHIBITS"}
        </span>
      </div>
    </div>
  );
}
