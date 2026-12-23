"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { createSmokedGlassMaterial } from "@/scene/materials/architecturalMaterials";

interface LayerTowerProps {
  reducedMotion: boolean;
}

const LAYERS = [
  { id: "l1", label: "Interface", y: 6.2, w: 5.4, d: 3.4 },
  { id: "l2", label: "API Gateway", y: 4.8, w: 5.8, d: 3.8 },
  { id: "l3", label: "Services", y: 3.4, w: 5.5, d: 3.5 },
  { id: "l4", label: "Data Layer", y: 2.0, w: 6.2, d: 4.0 },
  { id: "l5", label: "Deployment", y: 0.75, w: 6.8, d: 4.4 },
];

/**
 * CHAMBER 01 — THE DISSECTED TOWER (About & 5-Layer Architecture)
 * Monumental stacked strata linked by vertical laser data-buses.
 * Hovering/pinning a stratum glides it forward and lights its conduit.
 */
export function LayerTower({ reducedMotion }: LayerTowerProps) {
  const slabRefs = useRef<Array<THREE.Group | null>>([]);
  const plateRefs = useRef<Array<THREE.Mesh | null>>([]);
  const glassMat = useMemo(() => createSmokedGlassMaterial("#4a93ff"), []);

  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0b111d",
        metalness: 0.86,
        roughness: 0.24,
      }),
    []
  );

  const plateMats = useMemo(
    () =>
      LAYERS.map(
        () =>
          new THREE.MeshStandardMaterial({
            color: "#122138",
            metalness: 0.7,
            roughness: 0.16,
            emissive: "#1b4fb0",
            emissiveIntensity: 0.35,
          })
      ),
    []
  );

  useEffect(() => {
    return () => {
      glassMat.dispose();
      bodyMat.dispose();
      plateMats.forEach((m) => m.dispose());
    };
  }, [glassMat, bodyMat, plateMats]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const focus = scrollStore.highlightedLayer;

    LAYERS.forEach((layer, idx) => {
      const group = slabRefs.current[idx];
      if (!group) return;

      const isFocused = focus === idx;
      const spread = focus !== null ? (idx - focus) * 0.42 : 0;
      const breathe = reducedMotion ? 0 : Math.sin(t * 0.5 + idx * 0.65) * 0.06;

      const targetY = layer.y + spread + breathe;
      const targetZ = isFocused ? 1.8 : 0;
      const targetScale = isFocused ? 1.07 : 1.0;

      group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 4.0, dt);
      group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 4.2, dt);
      const s = THREE.MathUtils.damp(group.scale.x, targetScale, 4.2, dt);
      group.scale.set(s, 1, s);

      const plate = plateRefs.current[idx];
      if (plate && plate.material instanceof THREE.MeshStandardMaterial) {
        plate.material.emissiveIntensity = THREE.MathUtils.damp(
          plate.material.emissiveIntensity,
          isFocused ? 2.1 : 0.32,
          5.0,
          dt
        );
      }
    });
  });

  return (
    <group position={[0, 0, -24]}>
      {/* Vertical corner laser data-buses tying all 5 layers together */}
      {[
        [-2.2, -1.3],
        [2.2, -1.3],
        [-2.2, 1.3],
        [2.2, 1.3],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 3.6, z]}>
          <cylinderGeometry args={[0.018, 0.018, 7.6, 8]} />
          <meshBasicMaterial color="#3b8aff" transparent opacity={0.45} toneMapped={false} />
        </mesh>
      ))}

      {/* Central axial optical conduit */}
      <mesh position={[0, 3.6, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 7.2, 16]} />
        <meshBasicMaterial color="#5da0ff" transparent opacity={0.32} toneMapped={false} />
      </mesh>

      {/* Five monumental floating architectural strata */}
      {LAYERS.map((layer, idx) => (
        <group
          key={layer.id}
          ref={(el) => {
            slabRefs.current[idx] = el;
          }}
          position={[0, layer.y, 0]}
        >
          <mesh material={bodyMat}>
            <boxGeometry args={[layer.w, 0.24, layer.d]} />
            <Edges threshold={15} color={idx % 2 === 0 ? "#4a93ff" : "#3a4d6b"} />
          </mesh>

          <mesh
            ref={(el) => {
              plateRefs.current[idx] = el;
            }}
            material={plateMats[idx]}
            position={[0, 0.13, 0]}
          >
            <boxGeometry args={[layer.w * 0.82, 0.03, layer.d * 0.76]} />
          </mesh>

          {/* Smoked glass perimeter canopy */}
          <mesh material={glassMat} position={[0, 0.24, 0]}>
            <boxGeometry args={[layer.w * 0.94, 0.02, layer.d * 0.9]} />
          </mesh>

          {/* Crisp front edge electric-blue strip */}
          <mesh position={[0, 0, layer.d * 0.5 + 0.01]}>
            <boxGeometry args={[layer.w * 0.42, 0.04, 0.02]} />
            <meshBasicMaterial color="#5da0ff" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
