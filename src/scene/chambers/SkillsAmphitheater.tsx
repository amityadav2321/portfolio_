"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { worldState } from "@/lib/worldState";

interface SkillsAmphitheaterProps {
  reducedMotion: boolean;
}

const CLUSTER_COUNT = 6;
const BLADES_PER_CLUSTER = 5;

/**
 * CHAMBER 03 — THE SIGNAL MATRIX (Skills)
 * Semicircular brutalist amphitheater of precision anodized titanium blades
 * grouped into 6 engineering clusters; active category elevates cleanly.
 */
export function SkillsAmphitheater({ reducedMotion }: SkillsAmphitheaterProps) {
  const clusterRefs = useRef<Array<THREE.Group | null>>([]);
  const bladeRefs = useRef<Array<Array<THREE.Mesh | null>>>(
    Array.from({ length: CLUSTER_COUNT }, () => [])
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const active = worldState.skillCluster;

    clusterRefs.current.forEach((group, idx) => {
      if (!group) return;
      const isSelected = active === idx;
      const idle = reducedMotion ? 0 : Math.sin(t * 0.65 + idx * 0.9) * 0.08;
      const targetY = (isSelected ? 1.2 : 0) + idle;
      group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 4.2, dt);

      const targetEmissive = isSelected ? 1.85 : active === null ? 0.36 : 0.08;
      bladeRefs.current[idx]?.forEach((mesh) => {
        if (mesh && mesh.material instanceof THREE.MeshStandardMaterial) {
          mesh.material.emissiveIntensity = THREE.MathUtils.damp(
            mesh.material.emissiveIntensity,
            targetEmissive,
            4.5,
            dt
          );
        }
      });
    });
  });

  useEffect(() => {
    return () => {
      bladeRefs.current = [];
    };
  }, []);

  return (
    <group position={[0, 0, -82]}>
      {/* Sweeping floor halo ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[7.4, 7.65, 96]} />
        <meshBasicMaterial color="#3b8aff" transparent opacity={0.4} toneMapped={false} />
      </mesh>

      {Array.from({ length: CLUSTER_COUNT }).map((_, clusterIdx) => {
        const angle =
          -Math.PI * 0.78 + (clusterIdx / (CLUSTER_COUNT - 1)) * Math.PI * 0.56;
        const radius = 8.4;
        const cx = Math.cos(angle) * radius;
        const cz = Math.sin(angle) * radius + 1.5;

        return (
          <group
            key={clusterIdx}
            ref={(el) => {
              clusterRefs.current[clusterIdx] = el;
            }}
            position={[cx, 0, cz]}
            rotation={[0, -angle + Math.PI / 2, 0]}
          >
            {Array.from({ length: BLADES_PER_CLUSTER }).map((__, bIdx) => {
              const offset = (bIdx - 2) * 0.42;
              const h = 2.6 + ((clusterIdx * 3 + bIdx * 5) % 4) * 0.75;
              return (
                <mesh
                  key={bIdx}
                  ref={(el) => {
                    if (!bladeRefs.current[clusterIdx]) {
                      bladeRefs.current[clusterIdx] = [];
                    }
                    bladeRefs.current[clusterIdx][bIdx] = el;
                  }}
                  position={[offset, h * 0.5, 0]}
                >
                  <boxGeometry args={[0.26, h, 0.85]} />
                  <meshStandardMaterial
                    color="#0e1522"
                    metalness={0.88}
                    roughness={0.22}
                    emissive="#1646a1"
                    emissiveIntensity={0.32}
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}
