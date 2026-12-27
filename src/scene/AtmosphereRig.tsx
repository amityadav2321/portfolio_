"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { getActiveMood, worldState } from "@/lib/worldState";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface AtmosphereRigProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

function seeded(i: number, seed: number): number {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function AtmosphereRig({ tier, reducedMotion }: AtmosphereRigProps) {
  const fogRef = useRef<THREE.Fog>(null);
  const bgRef = useRef<THREE.Color>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const accentDirRef = useRef<THREE.DirectionalLight>(null);
  const dustRef = useRef<THREE.Points>(null);

  const fogColorTarget = useMemo(() => new THREE.Color("#04060b"), []);
  const accentColorTarget = useMemo(() => new THREE.Color("#2f7bff"), []);
  const hemiSkyTarget = useMemo(() => new THREE.Color("#9db7e0"), []);
  const hemiGroundTarget = useMemo(() => new THREE.Color("#080614"), []);
  const dustColorTarget = useMemo(() => new THREE.Color("#a8c7ff"), []);

  // Subtle floating architectural micro-dust distributed along the entire 160m world
  const dustCount = tier === "high" ? 180 : tier === "medium" ? 80 : 0;
  const dustGeometry = useMemo(() => {
    if (dustCount === 0) return null;
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      pos[i * 3] = (seeded(i, 1) - 0.5) * 34;
      pos[i * 3 + 1] = 0.5 + seeded(i, 2) * 14;
      pos[i * 3 + 2] = 10 - seeded(i, 3) * 175;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [dustCount]);

  const dustMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#a8c7ff",
        size: 0.055,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(() => {
    return () => {
      dustGeometry?.dispose();
      dustMaterial.dispose();
    };
  }, [dustGeometry, dustMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mood = getActiveMood();
    const isLight = worldState.theme === "light";

    fogColorTarget.set(isLight ? "#eef3fb" : mood.fog);
    accentColorTarget.set(isLight ? "#2563eb" : mood.accent);
    hemiSkyTarget.set(isLight ? "#ffffff" : "#9db7e0");
    hemiGroundTarget.set(isLight ? "#d7e3f5" : "#080614");
    dustColorTarget.set(isLight ? "#3b82f6" : "#a8c7ff");

    if (fogRef.current) {
      fogRef.current.color.lerp(fogColorTarget, dt * 3.0);
      fogRef.current.near = THREE.MathUtils.damp(
        fogRef.current.near,
        isLight ? 16 : mood.fogNear,
        2.4,
        dt
      );
      fogRef.current.far = THREE.MathUtils.damp(
        fogRef.current.far,
        isLight ? 48 : mood.fogFar,
        2.4,
        dt
      );
    }

    if (bgRef.current) {
      bgRef.current.lerp(fogColorTarget, dt * 3.0);
    }

    if (hemiRef.current) {
      hemiRef.current.color.lerp(hemiSkyTarget, dt * 3.0);
      hemiRef.current.groundColor.lerp(hemiGroundTarget, dt * 3.0);
      hemiRef.current.intensity = THREE.MathUtils.damp(
        hemiRef.current.intensity,
        isLight ? 1.35 : 0.56,
        3.0,
        dt
      );
    }

    if (keyRef.current) {
      keyRef.current.intensity = THREE.MathUtils.damp(
        keyRef.current.intensity,
        isLight ? 1.9 : 2.05,
        3.0,
        dt
      );
    }

    if (accentDirRef.current) {
      accentDirRef.current.color.lerp(accentColorTarget, dt * 2.6);
    }

    if (dustRef.current) {
      const mat = dustRef.current.material as THREE.PointsMaterial;
      mat.color.lerp(dustColorTarget, dt * 3.0);
      mat.opacity = THREE.MathUtils.damp(
        mat.opacity,
        isLight ? 0.22 : 0.34,
        3.0,
        dt
      );
    }

    // Cursor-reactive directional rim sheen gliding ahead of the camera
    if (cursorLightRef.current) {
      const camZ = state.camera.position.z;
      const targetX = reducedMotion ? 2.5 : scrollStore.pointerX * 7.5;
      const targetY = 3.8 + (reducedMotion ? 0 : scrollStore.pointerY * 2.8);
      const targetZ = camZ - 9;

      cursorLightRef.current.position.x = THREE.MathUtils.damp(
        cursorLightRef.current.position.x,
        targetX,
        3.2,
        dt
      );
      cursorLightRef.current.position.y = THREE.MathUtils.damp(
        cursorLightRef.current.position.y,
        targetY,
        3.2,
        dt
      );
      cursorLightRef.current.position.z = THREE.MathUtils.damp(
        cursorLightRef.current.position.z,
        targetZ,
        3.2,
        dt
      );
      cursorLightRef.current.color.lerp(accentColorTarget, dt * 2.6);
    }

    if (dustRef.current && !reducedMotion) {
      dustRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.25;
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={["#04060b"]} />
      <fog ref={fogRef} attach="fog" args={["#04060b", 14, 44]} />

      {/* Dramatic cathedral lighting rig — midnight navy + electric blue + restrained violet rim */}
      <hemisphereLight ref={hemiRef} args={["#9db7e0", "#080614", 0.56]} />

      {/* Overhead silver-white architectural key */}
      <directionalLight
        ref={keyRef}
        position={[8, 22, 12]}
        intensity={2.05}
        color="#e8effc"
      />

      {/* Dynamic mood-tinted rim light */}
      <directionalLight
        ref={accentDirRef}
        position={[-14, 8, -20]}
        intensity={1.55}
        color="#2f7bff"
      />

      {/* Restrained violet counter-rim for chromatic depth (studio quality, zero neon slop) */}
      <directionalLight
        position={[14, 5, -16]}
        intensity={0.62}
        color="#7b68ee"
      />

      {/* Cursor-reactive localized specular highlight */}
      <pointLight
        ref={cursorLightRef}
        position={[2.5, 4, 2]}
        intensity={22}
        distance={22}
        decay={1.8}
        color="#4a93ff"
      />

      {/* Procedural studio reflections */}
      <Environment
        resolution={tier === "low" ? 128 : 256}
        frames={1}
        environmentIntensity={0.9}
      >
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#dce8fb"
          scale={[26, 2.2, 1]}
          position={[0, 14, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#3b8aff"
          scale={[1.8, 16, 1]}
          position={[14, 2, -4]}
          rotation={[0, -Math.PI / 2.1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#9eb5d9"
          scale={[12, 10, 1]}
          position={[-14, 4, 2]}
          rotation={[0, Math.PI / 2.1, 0]}
        />
      </Environment>

      {/* Subtle atmospheric micro-dust across the megastructure */}
      {dustGeometry ? (
        <points ref={dustRef} geometry={dustGeometry} material={dustMaterial} />
      ) : null}
    </>
  );
}
