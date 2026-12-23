"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface AmbientGridProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

function seeded(index: number, offset: number): number {
  const x = Math.sin(index * 12.9898 + offset * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function AmbientGrid({ tier, reducedMotion }: AmbientGridProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = tier === "high" ? 72 : tier === "medium" ? 36 : 0;

  const pointsGeometry = useMemo(() => {
    if (count === 0) return null;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (seeded(i, 1) - 0.5) * 14;
      positions[i * 3 + 1] = (seeded(i, 2) - 0.5) * 7.5;
      positions[i * 3 + 2] = (seeded(i, 3) - 0.5) * 10 - 1;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [count]);

  const pointsMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#6ea8ff",
        size: 0.032,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(() => {
    return () => {
      pointsGeometry?.dispose();
      pointsMaterial.dispose();
    };
  }, [pointsGeometry, pointsMaterial]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.014;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
  });

  return (
    <group>
      {/* Subtle receding architectural datum grid */}
      <gridHelper
        args={[28, 28, "#18335f", "#101622"]}
        position={[0, -3.15, -1]}
      />

      {/* Restrained floating telemetry ticks */}
      {pointsGeometry ? (
        <points
          ref={pointsRef}
          geometry={pointsGeometry}
          material={pointsMaterial}
        />
      ) : null}
    </group>
  );
}
