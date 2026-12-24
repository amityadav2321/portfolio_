"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import {
  createBasaltRoughnessTexture,
  createBrushedMetalTexture,
  createVolumetricShaftMaterial,
} from "@/scene/materials/architecturalMaterials";
import { createCorePulseMaterial } from "@/scene/shaders/fresnelEdge";

interface AtriumCoreProps {
  reducedMotion: boolean;
}

/**
 * CHAMBER 00 — THE ATRIUM (Hero)
 * Cathedral-scale twin basalt entry gates framing a monumental floating
 * System Core Reactor pierced by a volumetric electric-blue light shaft.
 */
export function AtriumCore({ reducedMotion }: AtriumCoreProps) {
  const reactorRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const shaftRef = useRef<THREE.Mesh>(null);
  const spireRef = useRef<THREE.Mesh>(null);

  const resources = useMemo(() => {
    const basaltTex = createBasaltRoughnessTexture();
    const metalTex = createBrushedMetalTexture();
    const basaltMat = new THREE.MeshStandardMaterial({
      color: "#0b0f17",
      roughness: 0.78,
      metalness: 0.16,
      roughnessMap: basaltTex ?? undefined,
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: "#1a2333",
      roughness: 0.3,
      metalness: 0.92,
      roughnessMap: metalTex ?? undefined,
    });
    const shaftMat = createVolumetricShaftMaterial("#2f7bff", 0.25);
    const coreMat = createCorePulseMaterial();

    return { basaltTex, metalTex, basaltMat, titaniumMat, shaftMat, coreMat };
  }, []);

  useEffect(() => {
    return () => {
      resources.basaltTex?.dispose();
      resources.metalTex?.dispose();
      resources.basaltMat.dispose();
      resources.titaniumMat.dispose();
      resources.shaftMat.dispose();
      resources.coreMat.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      if (shaftRef.current && shaftRef.current.material instanceof THREE.ShaderMaterial) {
        shaftRef.current.material.uniforms.uTime.value = t;
      }
      if (spireRef.current && spireRef.current.material instanceof THREE.ShaderMaterial) {
        spireRef.current.material.uniforms.uTime.value = t;
      }
      if (reactorRef.current) {
        reactorRef.current.position.y = 3.25 + Math.sin(t * 0.45) * 0.16;
        reactorRef.current.rotation.y += dt * 0.08;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z = t * 0.12;
        ringARef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.22) * 0.18;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.y = -t * 0.16;
      }
      if (ringCRef.current) {
        ringCRef.current.rotation.z = -t * 0.09;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Twin colossal honed-basalt entry gates flanking the atrium */}
      {[-5.2, 5.2].map((x) => (
        <group key={x} position={[x, 0, 0.6]}>
          {/* Main towering monolith */}
          <mesh position={[0, 6.2, 0]} material={resources.basaltMat}>
            <boxGeometry args={[1.95, 12.4, 2.4]} />
            <Edges threshold={15} color="#26344b" />
          </mesh>
          {/* Razor-thin vertical electric-blue recess strip */}
          <mesh position={[x < 0 ? 0.99 : -0.99, 5.2, 0.55]}>
            <boxGeometry args={[0.04, 8.8, 0.08]} />
            <meshBasicMaterial color="#4a93ff" toneMapped={false} />
          </mesh>
          {/* Monumental base plinth */}
          <mesh position={[0, 0.28, 0]} material={resources.titaniumMat}>
            <boxGeometry args={[2.55, 0.56, 3.1]} />
          </mesh>
        </group>
      ))}

      {/* Upper cantilevered lintel beam creating soaring cathedral framing */}
      <mesh position={[0, 11.4, 0.6]} material={resources.basaltMat}>
        <boxGeometry args={[14.5, 1.15, 2.8]} />
        <Edges threshold={15} color="#1f2d44" />
      </mesh>

      {/* Piercing overhead volumetric electric-blue light shaft */}
      <mesh ref={shaftRef} position={[0, 5.6, 0]} material={resources.shaftMat}>
        <cylinderGeometry args={[0.9, 3.4, 11.6, 32, 1, true]} />
      </mesh>

      {/* Monumental dark titanium System Core plinth emerging from mirror floor */}
      <mesh position={[0, 0.2, 0]} material={resources.titaniumMat}>
        <cylinderGeometry args={[2.8, 3.35, 0.4, 6]} />
        <Edges threshold={15} color="#2f7bff" />
      </mesh>

      {/* Suspended Core Reactor assembly */}
      <group ref={reactorRef} position={[0, 3.25, 0]}>
        {/* Sculpted anodized obsidian inner diamond core */}
        <mesh material={resources.titaniumMat}>
          <octahedronGeometry args={[1.15, 0]} />
          <Edges threshold={12} color="#5da0ff" scale={1.015} />
        </mesh>

        {/* Glowing Fresnel scanline inner spire */}
        <mesh ref={spireRef} material={resources.coreMat}>
          <cylinderGeometry args={[0.26, 0.26, 5.2, 16]} />
        </mesh>

        {/* Three monumental concentric rotating gimbal rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.2, 0.045, 12, 96]} />
          <meshStandardMaterial
            color="#1c273b"
            metalness={0.94}
            roughness={0.22}
            emissive="#1a4ca3"
            emissiveIntensity={0.45}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[2.68, 0.02, 10, 108]} />
          <meshBasicMaterial color="#4d94ff" transparent opacity={0.55} toneMapped={false} />
        </mesh>

        <mesh ref={ringCRef} rotation={[Math.PI / 2.6, -0.3, 0]}>
          <torusGeometry args={[3.25, 0.018, 10, 120]} />
          <meshBasicMaterial color="#9688ff" transparent opacity={0.42} />
        </mesh>
      </group>
    </group>
  );
}
