"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { createVolumetricShaftMaterial } from "@/scene/materials/architecturalMaterials";

interface HorizonBeaconProps {
  reducedMotion: boolean;
}

/**
 * CHAMBER 05 — THE OPEN HORIZON (Contact Finale)
 * Serene colossal portal rising out of mirror water into twilight mist.
 */
export function HorizonBeacon({ reducedMotion }: HorizonBeaconProps) {
  const haloRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const shaftMat = useMemo(() => createVolumetricShaftMaterial("#7ab3ff", 0.24), []);

  useEffect(() => {
    return () => {
      shaftMat.dispose();
    };
  }, [shaftMat]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (beamRef.current && beamRef.current.material instanceof THREE.ShaderMaterial) {
      beamRef.current.material.uniforms.uTime.value = t;
    }
    if (haloRef.current) {
      const s = 1 + Math.sin(t * 0.7) * 0.03;
      haloRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[0, 0, -154]}>
      {/* Colossal horizon portal ring */}
      <mesh ref={haloRef} position={[0, 4.8, 0]}>
        <torusGeometry args={[6.4, 0.14, 16, 128]} />
        <meshStandardMaterial
          color="#162238"
          metalness={0.92}
          roughness={0.22}
          emissive="#2f7bff"
          emissiveIntensity={0.65}
        />
        <Edges threshold={20} color="#9bc4ff" />
      </mesh>

      {/* Luminous silver-blue twilight horizon disk */}
      <mesh position={[0, 4.8, -1.2]}>
        <circleGeometry args={[5.9, 64]} />
        <meshBasicMaterial
          color="#1d3b70"
          transparent
          opacity={0.42}
          toneMapped={false}
        />
      </mesh>

      {/* Rising serene vertical beacon */}
      <mesh ref={beamRef} position={[0, 8.5, 0]} material={shaftMat}>
        <cylinderGeometry args={[0.35, 2.2, 18, 24, 1, true]} />
      </mesh>

      {/* Low horizontal plinth framing the mirror water edge */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[18, 0.36, 1.4]} />
        <meshStandardMaterial color="#0b111c" metalness={0.82} roughness={0.32} />
      </mesh>
    </group>
  );
}
