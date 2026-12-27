"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { useTheme } from "@/lib/themeStore";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface MirrorFloorProps {
  tier: DeviceTier;
}

/**
 * Vast reflective architectural floor spanning the full 180m journey.
 * Dark honed-obsidian in dark mode; satin gallery stone in light mode.
 */
export function MirrorFloor({ tier }: MirrorFloorProps) {
  const isLight = useTheme() === "light";

  return (
    <group position={[0, 0, -78]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={false}>
        <planeGeometry args={[120, 220]} />
        {tier === "low" ? (
          <meshStandardMaterial
            color={isLight ? "#dce5f3" : "#070a11"}
            metalness={isLight ? 0.28 : 0.86}
            roughness={isLight ? 0.52 : 0.22}
          />
        ) : (
          <MeshReflectorMaterial
            key={isLight ? "floor-light" : "floor-dark"}
            blur={[280, 90]}
            resolution={tier === "high" ? 512 : 256}
            mixBlur={0.82}
            mixStrength={isLight ? 0.72 : 1.65}
            roughness={isLight ? 0.85 : 0.78}
            depthScale={0.5}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color={isLight ? "#e1e9f6" : "#070b13"}
            metalness={isLight ? 0.25 : 0.72}
            mirror={isLight ? 0.22 : 0.48}
          />
        )}
      </mesh>

      {/* Subtle architectural center axial light line running down the full corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <planeGeometry args={[0.045, 200]} />
        <meshBasicMaterial
          color={isLight ? "#1d64f2" : "#2f7bff"}
          transparent
          opacity={isLight ? 0.5 : 0.42}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
