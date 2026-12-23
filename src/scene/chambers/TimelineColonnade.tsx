"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createBasaltRoughnessTexture } from "@/scene/materials/architecturalMaterials";

/**
 * CHAMBER 02 — THE TIMELINE COLONNADE (Experience & Credentials)
 * Instanced honed-basalt monolith pylons + overhead slit skylights
 * lining the reflective walkway (only 2 draw calls for 24 monumental structures!).
 */
export function TimelineColonnade() {
  const pylonRef = useRef<THREE.InstancedMesh>(null);
  const stripRef = useRef<THREE.InstancedMesh>(null);

  const count = 12; // 6 pairs flanking z=-38 .. -66
  const basaltTex = useMemo(() => createBasaltRoughnessTexture(), []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const pair = Math.floor(i / 2);
      const z = -39 - pair * 4.8;
      const x = side * 6.8;

      if (pylonRef.current) {
        dummy.position.set(x, 5.5, z);
        dummy.scale.set(1, 1 + (pair % 2) * 0.14, 1);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        pylonRef.current.setMatrixAt(i, dummy.matrix);
      }

      if (stripRef.current) {
        dummy.position.set(side * 5.95, 5.2, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        stripRef.current.setMatrixAt(i, dummy.matrix);
      }
    }

    if (pylonRef.current) pylonRef.current.instanceMatrix.needsUpdate = true;
    if (stripRef.current) stripRef.current.instanceMatrix.needsUpdate = true;

    return () => {
      basaltTex?.dispose();
    };
  }, [basaltTex]);

  return (
    <group>
      <instancedMesh ref={pylonRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1.65, 11, 1.85]} />
        <meshStandardMaterial
          color="#0b1019"
          roughness={0.74}
          metalness={0.2}
          roughnessMap={basaltTex ?? undefined}
        />
      </instancedMesh>

      <instancedMesh ref={stripRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.05, 8.6, 0.1]} />
        <meshBasicMaterial color="#9fc0ef" toneMapped={false} />
      </instancedMesh>

      {/* Overhead rhythmic skylight lintels */}
      {[-41, -46, -51, -56, -61].map((z) => (
        <mesh key={z} position={[0, 10.6, z]}>
          <boxGeometry args={[15.5, 0.12, 0.45]} />
          <meshBasicMaterial color="#b7cff5" transparent opacity={0.48} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
