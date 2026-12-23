"use client";

import { Environment, Lightformer } from "@react-three/drei";

interface LightingRigProps {
  lowTier?: boolean;
}

export function LightingRig({ lowTier = false }: LightingRigProps) {
  return (
    <>
      <color attach="background" args={["#06070a"]} />
      <fog attach="fog" args={["#06070a", 10, 26]} />

      {/* Restrained studio key/fill/rim rig */}
      <hemisphereLight args={["#9fb7d9", "#0b0f18", 0.55]} />

      <directionalLight
        position={[6, 8, 5]}
        intensity={1.75}
        color="#e6eefc"
      />

      <directionalLight
        position={[-7, -2, -5]}
        intensity={0.75}
        color="#2f7bff"
      />

      <pointLight
        position={[2.4, 0.8, 2.2]}
        intensity={3.4}
        distance={9}
        decay={2}
        color="#4a93ff"
      />

      {/* Procedural studio HDR reflections (zero external HDR download) */}
      <Environment resolution={lowTier ? 128 : 256} frames={1} environmentIntensity={0.95}>
        {/* Overhead soft neutral strip */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#dce6f7"
          scale={[10, 2.2, 1]}
          position={[0, 7, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />

        {/* Right sharp electric-blue accent rim strip */}
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#3b8aff"
          scale={[1.2, 9, 1]}
          position={[7, 0.5, -1]}
          rotation={[0, -Math.PI / 2.2, 0]}
        />

        {/* Left cool steel fill panel */}
        <Lightformer
          form="rect"
          intensity={1.15}
          color="#8aa2c8"
          scale={[6, 6, 1]}
          position={[-7, 1, 2]}
          rotation={[0, Math.PI / 2.3, 0]}
        />

        {/* Subtle floor bounce strip for bottom chamfer readability */}
        <Lightformer
          form="rect"
          intensity={0.65}
          color="#1f3b6d"
          scale={[12, 4, 1]}
          position={[0, -5.5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>
    </>
  );
}
