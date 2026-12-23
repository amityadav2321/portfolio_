"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface MirrorFloorProps {
  tier: DeviceTier;
}

/**
 * Vast dark honed-obsidian reflective floor spanning the full 180m journey.
 * Uses true planar reflection on desktop/medium tiers and lightweight glossy
 * metal shading on low/mobile tiers for silky FPS.
 */
export function MirrorFloor({ tier }: MirrorFloorProps) {
  return (
    <group position={[0, 0, -78]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={false}>
        <planeGeometry args={[120, 220]} />
        {tier === "low" ? (
          <meshStandardMaterial
            color="#070a11"
            metalness={0.86}
            roughness={0.22}
          />
        ) : (
          <MeshReflectorMaterial
            blur={[280, 90]}
            resolution={tier === "high" ? 512 : 256}
            mixBlur={0.82}
            mixStrength={1.65}
            roughness={0.78}
            depthScale={0.5}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#070b13"
            metalness={0.72}
            mirror={0.48}
          />
        )}
      </mesh>

      {/* Subtle architectural center axial light line running down the full corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <planeGeometry args={[0.045, 200]} />
        <meshBasicMaterial
          color="#2f7bff"
          transparent
          opacity={0.42}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
