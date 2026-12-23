"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";

interface WorldDirectorProps {
  reducedMotion: boolean;
}

/**
 * Continuous CatmullRomCurve3 camera spline flying smoothly through all
 * 6 architectural chambers of the 158m Infinite Architecture megastructure.
 */
export function WorldDirector({ reducedMotion }: WorldDirectorProps) {
  const camPoint = useRef(new THREE.Vector3(0.8, 2.5, 11.8));
  const lookPoint = useRef(new THREE.Vector3(0.2, 2.8, 0));

  const curves = useMemo(() => {
    const camPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, 2.6, 12.2),    // 00 Atrium Hero
      new THREE.Vector3(4.6, 4.3, -12.0),   // 01 Layer Tower (About)
      new THREE.Vector3(-0.6, 2.7, -36.5),  // 02 Timeline Colonnade (Experience)
      new THREE.Vector3(0.0, 5.2, -66.5),   // 03 Skills Amphitheater
      new THREE.Vector3(2.4, 3.6, -100.5),  // 04 Project Chambers (open left HUD)
      new THREE.Vector3(0.0, 2.7, -133.5),  // 05 Horizon Beacon (Contact)
    ]);

    const lookPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 3.1, 0.0),     // Atrium Core
      new THREE.Vector3(0.0, 3.6, -24.0),   // Layer Tower
      new THREE.Vector3(0.0, 3.0, -58.0),   // Colonnade axis
      new THREE.Vector3(0.0, 2.0, -82.0),   // Blade amphitheater
      new THREE.Vector3(0.2, 3.1, -114.0),  // Living Project Chamber
      new THREE.Vector3(0.0, 4.3, -154.0),  // Horizon Portal
    ]);

    return { camPath, lookPath };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(scrollStore.progress, 0, 1);
    const isPortrait = state.size.width < 820;

    const targetPos = curves.camPath.getPointAt(p);
    const targetLook = curves.lookPath.getPointAt(p);

    // Pull back slightly on portrait mobile so monuments crown the upper 55% cleanly
    const zPull = isPortrait ? 3.8 : 0;
    const yLift = isPortrait ? 0.55 : 0;
    const xOffset = isPortrait ? -targetPos.x * 0.65 : 0;

    // Interactive zoom-to-layer inside Chamber 01 (About)
    const inAbout = scrollStore.activeSection === "about" && scrollStore.highlightedLayer !== null;
    const layerY = inAbout ? 6.2 - (scrollStore.highlightedLayer ?? 0) * 1.35 : null;

    const px = reducedMotion ? 0 : scrollStore.pointerX * (isPortrait ? 0.25 : 0.75);
    const py = reducedMotion ? 0 : scrollStore.pointerY * (isPortrait ? 0.15 : 0.42);

    camPoint.current.x = THREE.MathUtils.damp(
      camPoint.current.x,
      targetPos.x + xOffset + px,
      2.6,
      dt
    );
    camPoint.current.y = THREE.MathUtils.damp(
      camPoint.current.y,
      (layerY !== null ? layerY + 0.5 : targetPos.y + yLift) + py,
      2.6,
      dt
    );
    camPoint.current.z = THREE.MathUtils.damp(
      camPoint.current.z,
      targetPos.z + zPull - (inAbout ? 2.1 : 0),
      2.6,
      dt
    );

    lookPoint.current.x = THREE.MathUtils.damp(
      lookPoint.current.x,
      isPortrait ? 0 : targetLook.x,
      3.0,
      dt
    );
    lookPoint.current.y = THREE.MathUtils.damp(
      lookPoint.current.y,
      (layerY !== null ? layerY : targetLook.y) - (isPortrait ? 1.15 : 0),
      3.0,
      dt
    );
    lookPoint.current.z = THREE.MathUtils.damp(
      lookPoint.current.z,
      targetLook.z,
      3.0,
      dt
    );

    const cam = state.camera;
    cam.position.copy(camPoint.current);
    cam.lookAt(lookPoint.current);
  });

  return null;
}
