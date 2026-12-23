"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";

interface SceneDirectorProps {
  reducedMotion: boolean;
}

export function SceneDirector({ reducedMotion }: SceneDirectorProps) {
  const targetLook = useRef(new THREE.Vector3(0.4, 0, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollStore.progress;
    const isMobile = state.size.width < 1024;
    const cam = state.camera;

    const baseZ = isMobile ? 9.2 : 7.3;
    const horizonPull = Math.max(0, (p - 0.82) / 0.18);
    const targetZ = baseZ - Math.sin(p * Math.PI) * 0.85 + horizonPull * 0.95;
    const targetY =
      0.55 + p * 0.45 - horizonPull * 0.55 - (reducedMotion ? 0 : scrollStore.pointerY * 0.18);
    const targetX = reducedMotion ? 0 : scrollStore.pointerX * 0.32;

    cam.position.x = THREE.MathUtils.damp(cam.position.x, targetX, 2.4, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 2.4, dt);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 2.4, dt);

    const lookX = isMobile ? 0 : 0.45 - p * 0.25 + horizonPull * 0.2;
    const lookY = -0.05 + p * 0.1 - horizonPull * 0.12;

    targetLook.current.x = THREE.MathUtils.damp(targetLook.current.x, lookX, 2.8, dt);
    targetLook.current.y = THREE.MathUtils.damp(targetLook.current.y, lookY, 2.8, dt);
    targetLook.current.z = 0;

    cam.lookAt(targetLook.current);
  });

  return null;
}
