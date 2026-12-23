"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import {
  createCorePulseMaterial,
  createRimGlowMaterial,
} from "@/scene/shaders/fresnelEdge";

interface MonolithCoreProps {
  reducedMotion: boolean;
}

interface SlabConfig {
  id: string;
  baseY: number;
  width: number;
  depth: number;
  thickness: number;
  expandFactor: number;
  accentEdge: boolean;
  twistOffset: number;
}

const SLABS: SlabConfig[] = [
  {
    id: "ui-plane",
    baseY: 1.18,
    width: 2.35,
    depth: 1.75,
    thickness: 0.14,
    expandFactor: 1.15,
    accentEdge: true,
    twistOffset: 0.12,
  },
  {
    id: "api-gateway",
    baseY: 0.4,
    width: 2.55,
    depth: 1.9,
    thickness: 0.16,
    expandFactor: 0.42,
    accentEdge: false,
    twistOffset: -0.06,
  },
  {
    id: "services-layer",
    baseY: -0.4,
    width: 2.45,
    depth: 1.82,
    thickness: 0.16,
    expandFactor: -0.42,
    accentEdge: true,
    twistOffset: 0.08,
  },
  {
    id: "data-core",
    baseY: -1.18,
    width: 2.7,
    depth: 2.02,
    thickness: 0.2,
    expandFactor: -1.15,
    accentEdge: false,
    twistOffset: -0.1,
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function MonolithCore({ reducedMotion }: MonolithCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const slabRefs = useRef<Array<THREE.Group | null>>([]);
  const plateRefs = useRef<Array<THREE.Mesh | null>>([]);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const corePulseRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  const coreShader = useMemo(() => createCorePulseMaterial(), []);
  const glowShader = useMemo(() => createRimGlowMaterial("#2f7bff", 0.24, 2.8), []);

  const slabMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0b0f17",
        metalness: 0.88,
        roughness: 0.24,
      }),
    []
  );

  const plateMaterials = useMemo(
    () =>
      SLABS.map(
        () =>
          new THREE.MeshStandardMaterial({
            color: "#111b2e",
            metalness: 0.65,
            roughness: 0.14,
            emissive: "#0f2d61",
            emissiveIntensity: 0.42,
          })
      ),
    []
  );

  const trimMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#4d94ff",
        toneMapped: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      coreShader.dispose();
      glowShader.dispose();
      slabMaterial.dispose();
      plateMaterials.forEach((mat) => mat.dispose());
      trimMaterial.dispose();
    };
  }, [coreShader, glowShader, slabMaterial, plateMaterials, trimMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollStore.progress;
    const isMobile = size.width < 1024;

    if (!reducedMotion && corePulseRef.current) {
      const mat = corePulseRef.current.material;
      if (mat instanceof THREE.ShaderMaterial) {
        mat.uniforms.uTime.value = t;
      }
    }

    if (rootRef.current) {
      // Desktop anchors the monolith to the right of hero typography,
      // gently shifting toward center-back during deep editorial sections.
      const heroOffset = isMobile ? 0 : 2.15;
      const midOffset = isMobile ? 0 : 1.55;
      const contactOffset = isMobile ? 0 : 1.9;

      const phaseAbout = smoothstep(0.08, 0.34, p);
      const phaseContact = smoothstep(0.76, 0.96, p);

      const targetX = THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(heroOffset, midOffset, phaseAbout),
        contactOffset,
        phaseContact
      );
      const projectActive = scrollStore.activeProject !== null;
      const targetScale = projectActive
        ? 0.001
        : isMobile
          ? 0.72
          : 1.0 - phaseAbout * 0.1 + phaseContact * 0.04;
      const baseRotY = -0.56 + p * Math.PI * 1.15;
      const idleRotY = reducedMotion ? 0 : Math.sin(t * 0.28) * 0.09;
      const pointerRotY = reducedMotion ? 0 : scrollStore.pointerX * 0.16;
      const pointerRotX = reducedMotion ? 0 : scrollStore.pointerY * 0.08;
      const velocityTilt = reducedMotion
        ? 0
        : THREE.MathUtils.clamp(scrollStore.velocity * 0.0028, -0.14, 0.14);
      const floatY = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.09;

      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        targetX,
        3.2,
        dt
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        floatY,
        3.0,
        dt
      );
      const nextScale = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 4.4, dt);
      rootRef.current.scale.setScalar(nextScale);
      rootRef.current.visible = nextScale > 0.015;

      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        baseRotY + idleRotY + pointerRotY,
        2.8,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        0.16 + pointerRotX + velocityTilt,
        2.8,
        dt
      );
    }

    // Disassembly curve: tight monolith in Hero -> separated blueprint in About/Skills
    // -> calm re-converging architecture toward Contact.
    const expandOpen = smoothstep(0.06, 0.34, p);
    const expandClose = smoothstep(0.76, 0.96, p);
    const explodeAmount = Math.max(0, expandOpen * (1 - expandClose * 0.72));

    const activeLayer = scrollStore.highlightedLayer;

    SLABS.forEach((slab, idx) => {
      const group = slabRefs.current[idx];
      if (!group) return;
      const isHighlighted = activeLayer === idx;
      const targetY = slab.baseY + slab.expandFactor * explodeAmount * 0.85;
      const targetZ = isHighlighted ? 0.42 : 0;
      const targetRotY = slab.twistOffset * explodeAmount + (isHighlighted ? 0.08 : 0);

      group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 3.6, dt);
      group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 4.5, dt);
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3.6, dt);

      const plate = plateRefs.current[idx];
      if (plate && plate.material instanceof THREE.MeshStandardMaterial) {
        const targetIntensity = isHighlighted ? 1.55 : 0.42;
        plate.material.emissiveIntensity = THREE.MathUtils.damp(
          plate.material.emissiveIntensity,
          targetIntensity,
          5.0,
          dt
        );
      }
    });

    if (ringOuterRef.current && !reducedMotion) {
      ringOuterRef.current.rotation.z = t * 0.08 + p * 0.8;
    }
    if (ringInnerRef.current && !reducedMotion) {
      ringInnerRef.current.rotation.z = -t * 0.14 - p * 1.1;
    }
    if (corePulseRef.current && !reducedMotion) {
      const pulse = 1 + Math.sin(t * 1.6) * 0.04;
      corePulseRef.current.scale.set(pulse, 1, pulse);
    }
  });

  return (
    <group ref={rootRef} position={[2.15, 0, 0]} rotation={[0.16, -0.56, 0]}>
      {/* Central illuminated obsidian data spine */}
      <mesh>
        <boxGeometry args={[0.58, 3.15, 0.58]} />
        <meshStandardMaterial
          color="#06090f"
          metalness={0.92}
          roughness={0.18}
        />
        <Edges threshold={15} color="#2f7bff" scale={1.004} />
      </mesh>

      {/* Custom GLSL pulsing inner energy sleeve */}
      <mesh ref={corePulseRef} material={coreShader}>
        <boxGeometry args={[0.64, 3.18, 0.64]} />
      </mesh>

      {/* Soft Fresnel rim halo around spine (fake studio glow, zero postprocessing cost) */}
      <mesh material={glowShader}>
        <cylinderGeometry args={[0.95, 0.95, 3.6, 24, 1, true]} />
      </mesh>

      {/* Subtle architectural datum rings */}
      <mesh ref={ringOuterRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[2.55, 0.008, 12, 96]} />
        <meshBasicMaterial color="#3b8aff" transparent opacity={0.32} />
      </mesh>

      <mesh ref={ringInnerRef} rotation={[Math.PI / 2.25, 0.25, 0]} position={[0, 0.05, 0]}>
        <torusGeometry args={[1.95, 0.006, 10, 72]} />
        <meshBasicMaterial color="#8cbaff" transparent opacity={0.22} />
      </mesh>

      {/* Layered compute slabs representing full-stack architecture */}
      {SLABS.map((slab, idx) => (
        <group
          key={slab.id}
          ref={(el) => {
            slabRefs.current[idx] = el;
          }}
          position={[0, slab.baseY, 0]}
        >
          {/* Main machined slab */}
          <mesh material={slabMaterial}>
            <boxGeometry args={[slab.width, slab.thickness, slab.depth]} />
            <Edges
              threshold={15}
              color={slab.accentEdge ? "#4a93ff" : "#3a4659"}
              scale={1.002}
            />
          </mesh>

          {/* Recessed optical top plate */}
          <mesh
            ref={(el) => {
              plateRefs.current[idx] = el;
            }}
            material={plateMaterials[idx]}
            position={[0, slab.thickness * 0.5 + 0.004, 0]}
          >
            <boxGeometry args={[slab.width * 0.78, 0.012, slab.depth * 0.72]} />
          </mesh>

          {/* Hairline front electric-blue indicator strip */}
          {slab.accentEdge ? (
            <mesh
              material={trimMaterial}
              position={[0, 0, slab.depth * 0.5 + 0.006]}
            >
              <boxGeometry args={[slab.width * 0.36, 0.018, 0.012]} />
            </mesh>
          ) : null}
        </group>
      ))}
    </group>
  );
}
