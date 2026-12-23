"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import type { ProjectSculptureId } from "@/types/portfolio";

interface ProjectSculpturesProps {
  reducedMotion: boolean;
}

function createDeterministicBars() {
  const bars: Array<{ x: number; z: number; h: number; accent: boolean }> = [];
  for (let gx = -2; gx <= 2; gx += 1) {
    for (let gz = -2; gz <= 2; gz += 1) {
      const hash = Math.abs(Math.sin(gx * 12.9898 + gz * 78.233) * 43758.5453) % 1;
      const dist = Math.hypot(gx, gz);
      const h = 0.45 + (1 - Math.min(dist / 3.2, 1)) * 1.3 + hash * 0.65;
      bars.push({
        x: gx * 0.42,
        z: gz * 0.42,
        h,
        accent: dist < 1.1 || (gx === 1 && gz === -1),
      });
    }
  }
  return bars;
}

const DEVPILOT_BARS = createDeterministicBars();

function KnowledgeOSSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const scanRef = useRef<THREE.Mesh>(null);
  const strata = [-1.05, -0.52, 0, 0.52, 1.05];

  useFrame((state) => {
    if (reducedMotion || !scanRef.current) return;
    scanRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 1.25;
  });

  return (
    <group>
      {/* Translucent architectural knowledge strata */}
      {strata.map((y, idx) => (
        <mesh key={y} position={[0, y, 0]} rotation={[0, idx * 0.08, 0]}>
          <boxGeometry args={[2.1 - idx * 0.08, 0.09, 1.55 - idx * 0.06]} />
          <meshStandardMaterial
            color={idx === 2 ? "#13223b" : "#0b111c"}
            metalness={0.82}
            roughness={0.2}
          />
          <Edges
            threshold={15}
            color={idx % 2 === 0 ? "#4a93ff" : "#3a4a63"}
            scale={1.004}
          />
        </mesh>
      ))}

      {/* Central indexing spine */}
      <mesh>
        <boxGeometry args={[0.16, 2.55, 0.16]} />
        <meshStandardMaterial color="#183d7a" emissive="#2f7bff" emissiveIntensity={1.1} />
      </mesh>

      {/* Moving retrieval scan plane */}
      <mesh ref={scanRef}>
        <boxGeometry args={[2.45, 0.025, 1.88]} />
        <meshBasicMaterial color="#5da0ff" transparent opacity={0.72} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ConnectifySculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const arcGeometries = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.95, 0, 0),
        new THREE.Vector3(0, 0.85, 0.45),
        new THREE.Vector3(0.95, 0, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.95, 0, 0),
        new THREE.Vector3(0, -0.68, -0.52),
        new THREE.Vector3(0.95, 0, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.95, 0, 0),
        new THREE.Vector3(0, 0.15, -0.9),
        new THREE.Vector3(0.95, 0, 0),
      ]),
    ];
    return {
      curves,
      tubes: curves.map((curve) => new THREE.TubeGeometry(curve, 36, 0.016, 8, false)),
    };
  }, []);

  useEffect(() => {
    return () => {
      arcGeometries.tubes.forEach((tube) => tube.dispose());
    };
  }, [arcGeometries]);

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = (state.clock.elapsedTime * 0.35) % 1;
    const pos = arcGeometries.curves[0].getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      {/* Twin primary communication nodes */}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <icosahedronGeometry args={[0.42, 1]} />
          <meshStandardMaterial color="#0b1322" metalness={0.86} roughness={0.18} />
          <Edges threshold={12} color="#4a93ff" scale={1.03} />
        </mesh>
      ))}

      {/* Real-time signal arcs */}
      {arcGeometries.tubes.map((geometry, idx) => (
        <mesh key={idx} geometry={geometry}>
          <meshBasicMaterial
            color={idx === 0 ? "#5da0ff" : "#2f7bff"}
            transparent
            opacity={idx === 0 ? 0.85 : 0.45}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Traveling message pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color="#9cc5ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function DevPilotSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !beamRef.current) return;
    beamRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.75) * 0.92;
  });

  return (
    <group position={[0, -0.55, 0]}>
      {/* Repository base datum plate */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[2.5, 0.08, 2.5]} />
        <meshStandardMaterial color="#090e17" metalness={0.86} roughness={0.28} />
        <Edges threshold={15} color="#2f7bff" scale={1.003} />
      </mesh>

      {/* Indexed repository node columns */}
      {DEVPILOT_BARS.map((bar, idx) => (
        <mesh key={idx} position={[bar.x, bar.h * 0.5, bar.z]}>
          <boxGeometry args={[0.26, bar.h, 0.26]} />
          <meshStandardMaterial
            color={bar.accent ? "#16294a" : "#0c121e"}
            metalness={0.82}
            roughness={0.24}
            emissive={bar.accent ? "#1f5ec7" : "#000000"}
            emissiveIntensity={bar.accent ? 0.5 : 0}
          />
          <Edges
            threshold={15}
            color={bar.accent ? "#5da0ff" : "#384862"}
            scale={1.006}
          />
        </mesh>
      ))}

      {/* Scanning indexing plane */}
      <mesh ref={beamRef} position={[0, 1.05, 0]}>
        <boxGeometry args={[0.02, 2.15, 2.35]} />
        <meshBasicMaterial color="#4a93ff" transparent opacity={0.34} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CallNixSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const waveRefs = useRef<Array<THREE.Mesh | null>>([]);
  const rings = [0.6, 0.92, 1.24, 1.56];

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    waveRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const s = 1 + Math.sin(t * 1.4 - idx * 0.65) * 0.06;
      mesh.scale.set(s, s, 1);
    });
  });

  return (
    <group>
      {/* Central peer aperture */}
      <mesh>
        <sphereGeometry args={[0.26, 24, 24]} />
        <meshStandardMaterial
          color="#163569"
          emissive="#4a93ff"
          emissiveIntensity={1.25}
          metalness={0.4}
          roughness={0.18}
        />
      </mesh>

      {/* Concentric WebRTC acoustic/signal rings */}
      {rings.map((radius, idx) => (
        <mesh
          key={radius}
          ref={(el) => {
            waveRefs.current[idx] = el;
          }}
          rotation={[0, 0.35 * (idx % 2 === 0 ? 1 : -1), 0]}
        >
          <torusGeometry args={[radius, 0.022 - idx * 0.002, 12, 84]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#4a93ff" : "#1c3357"}
            metalness={0.78}
            roughness={0.22}
            emissive={idx % 2 === 0 ? "#2f7bff" : "#000000"}
            emissiveIntensity={idx % 2 === 0 ? 0.55 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

const SCULPTURE_ORDER: ProjectSculptureId[] = [
  "knowledgeos",
  "connectify",
  "devpilot",
  "callnix",
];

export function ProjectSculptures({ reducedMotion }: ProjectSculpturesProps) {
  const wrapperRef = useRef<THREE.Group>(null);
  const itemRefs = useRef<Array<THREE.Group | null>>([]);
  const { size } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const active = scrollStore.activeProject;
    const isMobile = size.width < 1024;

    if (wrapperRef.current) {
      const targetX = isMobile ? 0 : 2.15;
      wrapperRef.current.position.x = THREE.MathUtils.damp(
        wrapperRef.current.position.x,
        targetX,
        3.6,
        dt
      );
      wrapperRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.08;
      const rotTargetY =
        (reducedMotion ? 0 : t * 0.22) + (reducedMotion ? 0 : scrollStore.pointerX * 0.24);
      const rotTargetX = 0.14 + (reducedMotion ? 0 : scrollStore.pointerY * 0.09);
      wrapperRef.current.rotation.y = THREE.MathUtils.damp(
        wrapperRef.current.rotation.y,
        rotTargetY,
        3.2,
        dt
      );
      wrapperRef.current.rotation.x = THREE.MathUtils.damp(
        wrapperRef.current.rotation.x,
        rotTargetX,
        3.2,
        dt
      );
    }

    SCULPTURE_ORDER.forEach((id, idx) => {
      const group = itemRefs.current[idx];
      if (!group) return;
      const isSelected = active === id;
      const targetScale = isSelected ? (isMobile ? 0.62 : 0.92) : 0.001;
      const next = THREE.MathUtils.damp(group.scale.x, targetScale, 5.2, dt);
      group.scale.setScalar(next);
      group.visible = next > 0.01;
    });
  });

  return (
    <group ref={wrapperRef} position={[2.15, 0, 0]}>
      <group
        ref={(el) => {
          itemRefs.current[0] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <KnowledgeOSSculpture reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          itemRefs.current[1] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <ConnectifySculpture reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          itemRefs.current[2] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <DevPilotSculpture reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          itemRefs.current[3] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <CallNixSculpture reducedMotion={reducedMotion} />
      </group>
    </group>
  );
}
