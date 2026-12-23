"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { createSmokedGlassMaterial } from "@/scene/materials/architecturalMaterials";
import type { ProjectSculptureId } from "@/types/portfolio";

interface ProjectChambersProps {
  reducedMotion: boolean;
}

const CITY_BARS = (() => {
  const arr: Array<{ x: number; z: number; h: number; glow: boolean }> = [];
  for (let gx = -3; gx <= 3; gx += 1) {
    for (let gz = -2; gz <= 2; gz += 1) {
      const seed = Math.abs(Math.sin(gx * 19.7 + gz * 73.1) * 43758.5) % 1;
      const dist = Math.hypot(gx, gz);
      const h = 1.6 + (1 - Math.min(dist / 4.2, 1)) * 4.8 + seed * 2.2;
      arr.push({
        x: gx * 1.35,
        z: gz * 1.35,
        h,
        glow: dist < 1.8 || seed > 0.72,
      });
    }
  }
  return arr;
})();

function KnowledgeOSVault({ reducedMotion }: { reducedMotion: boolean }) {
  const scanRef = useRef<THREE.Mesh>(null);
  const glassMat = useMemo(() => createSmokedGlassMaterial("#5da8ff"), []);

  useEffect(() => () => glassMat.dispose(), [glassMat]);

  useFrame((state) => {
    if (reducedMotion || !scanRef.current) return;
    scanRef.current.position.y = 3.2 + Math.sin(state.clock.elapsedTime * 0.75) * 2.8;
  });

  return (
    <group>
      {/* Twin rows of colossal smoked-glass knowledge vault monoliths */}
      {[-4.2, -1.6, 1.6, 4.2].map((x, idx) => (
        <group key={x} position={[x, 3.5, -1.5 + (idx % 2) * 1.8]}>
          <mesh material={glassMat}>
            <boxGeometry args={[1.5, 7.0, 2.8]} />
            <Edges threshold={15} color="#5da8ff" />
          </mesh>
          {/* Illuminated policy workflow shelves inside */}
          {[1.4, 3.0, 4.6, 5.8].map((y) => (
            <mesh key={y} position={[0, y - 3.5, 0]}>
              <boxGeometry args={[1.38, 0.05, 2.6]} />
              <meshBasicMaterial color="#4a93ff" transparent opacity={0.45} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Workflow routing arch bridges linking vaults */}
      {[-2.8, 0, 2.8].map((x, idx) => (
        <mesh key={x} position={[x, 2.4 + idx * 1.2, 0.2]}>
          <boxGeometry args={[2.8, 0.09, 0.4]} />
          <meshBasicMaterial color="#8cbaff" transparent opacity={0.62} toneMapped={false} />
        </mesh>
      ))}

      {/* Sweeping retrieval scan plane */}
      <mesh ref={scanRef} position={[0, 3.2, 0]}>
        <boxGeometry args={[11.2, 0.06, 5.6]} />
        <meshBasicMaterial color="#5da8ff" transparent opacity={0.34} toneMapped={false} />
      </mesh>
    </group>
  );
}

function DevPilotCity({ reducedMotion }: { reducedMotion: boolean }) {
  const scanRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !scanRef.current) return;
    scanRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.55) * 4.4;
  });

  return (
    <group>
      {/* Monumental indexed code monolith city */}
      {CITY_BARS.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h * 0.5, 0]}>
            <boxGeometry args={[0.88, b.h, 0.88]} />
            <meshStandardMaterial
              color={b.glow ? "#112242" : "#0b111c"}
              metalness={0.86}
              roughness={0.24}
              emissive={b.glow ? "#1b55c4" : "#000000"}
              emissiveIntensity={b.glow ? 0.55 : 0}
            />
            <Edges threshold={15} color={b.glow ? "#5da0ff" : "#24344d"} />
          </mesh>
          {b.glow ? (
            <mesh position={[0, b.h + 0.04, 0]}>
              <boxGeometry args={[0.86, 0.06, 0.86]} />
              <meshBasicMaterial color="#6da9ff" toneMapped={false} />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* Vertical laser code-indexing sweep blade */}
      <mesh ref={scanRef} position={[0, 4.2, 0]}>
        <boxGeometry args={[0.06, 8.6, 8.6]} />
        <meshBasicMaterial color="#2f7bff" transparent opacity={0.28} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ConnectifyHall({ reducedMotion }: { reducedMotion: boolean }) {
  const pulseARef = useRef<THREE.Mesh>(null);
  const pulseBRef = useRef<THREE.Mesh>(null);

  const fiberData = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 2.8, 0),
        new THREE.Vector3(0, 6.2, 1.2),
        new THREE.Vector3(4.2, 2.8, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 3.8, -0.8),
        new THREE.Vector3(0, 4.9, -1.6),
        new THREE.Vector3(4.2, 3.8, -0.8),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 1.8, 0.5),
        new THREE.Vector3(0, 0.85, 1.6),
        new THREE.Vector3(4.2, 1.8, 0.5),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 4.8, 0.2),
        new THREE.Vector3(0, 3.0, 0.4),
        new THREE.Vector3(4.2, 4.8, 0.2),
      ]),
    ];
    return {
      curves,
      tubes: curves.map((c) => new THREE.TubeGeometry(c, 48, 0.04, 8, false)),
    };
  }, []);

  useEffect(() => {
    return () => {
      fiberData.tubes.forEach((t) => t.dispose());
    };
  }, [fiberData]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (pulseARef.current) {
      pulseARef.current.position.copy(
        fiberData.curves[0].getPointAt((t * 0.28) % 1)
      );
    }
    if (pulseBRef.current) {
      pulseBRef.current.position.copy(
        fiberData.curves[1].getPointAt(1 - ((t * 0.22 + 0.4) % 1))
      );
    }
  });

  return (
    <group>
      {/* Twin colossal identity monoliths */}
      {[-4.2, 4.2].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 3.6, 0]}>
            <boxGeometry args={[1.65, 7.2, 1.65]} />
            <meshStandardMaterial color="#0d1423" metalness={0.88} roughness={0.22} />
            <Edges threshold={15} color="#6e9eff" />
          </mesh>
          <mesh position={[0, 3.6, 0.85]}>
            <boxGeometry args={[0.12, 6.2, 0.04]} />
            <meshBasicMaterial color="#6e9eff" toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Curved fiber-optic real-time arcs */}
      {fiberData.tubes.map((geometry, idx) => (
        <mesh key={idx} geometry={geometry}>
          <meshBasicMaterial
            color={idx < 2 ? "#7ba8ff" : "#3a73e8"}
            transparent
            opacity={idx < 2 ? 0.85 : 0.45}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Traveling live message packets */}
      <mesh ref={pulseARef}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#dcebff" toneMapped={false} />
      </mesh>
      <mesh ref={pulseBRef}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color="#9cc2ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function CallnixResonators({ reducedMotion }: { reducedMotion: boolean }) {
  const ringRefs = useRef<Array<THREE.Mesh | null>>([]);
  const waveRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    ringRefs.current.forEach((m, i) => {
      if (!m) return;
      const s = 1 + Math.sin(t * 1.6 - i * 0.55) * 0.07;
      m.scale.set(s, s, 1);
    });
    waveRefs.current.forEach((m, i) => {
      if (!m) return;
      const cycle = ((t * 0.35 + i * 0.33) % 1);
      m.scale.setScalar(0.6 + cycle * 4.2);
      const mat = m.material;
      if (mat instanceof THREE.MeshBasicMaterial) {
        mat.opacity = (1 - cycle) * 0.5;
      }
    });
  });

  return (
    <group>
      {/* Twin symmetric acoustic WebRTC tunnel apertures */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((z, idx) => (
        <mesh
          key={z}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          position={[0, 3.4, z]}
        >
          <torusGeometry args={[2.35 + Math.abs(idx - 2) * 0.35, 0.07, 16, 96]} />
          <meshStandardMaterial
            color="#102436"
            metalness={0.86}
            roughness={0.2}
            emissive="#4cc9f0"
            emissiveIntensity={idx === 2 ? 1.1 : 0.4}
          />
        </mesh>
      ))}

      {/* Core WebRTC peer light node */}
      <mesh position={[0, 3.4, 0]}>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshBasicMaterial color="#9be7ff" toneMapped={false} />
      </mesh>

      {/* Expanding acoustic ripples across mirror floor */}
      {[0, 1, 2].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            waveRefs.current[idx] = el;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.05, 0]}
        >
          <ringGeometry args={[1.2, 1.28, 72]} />
          <meshBasicMaterial color="#4cc9f0" transparent opacity={0.4} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

const ORDER: ProjectSculptureId[] = [
  "knowledgeos",
  "devpilot",
  "connectify",
  "callnix",
];

/**
 * CHAMBER 04 — THE FOUR LIVING PROJECT WORLDS (z = -114)
 * Full-bleed monumental environments swapping cleanly without extra canvases.
 */
export function ProjectChambers({ reducedMotion }: ProjectChambersProps) {
  const groupRefs = useRef<Array<THREE.Group | null>>([]);
  const stageRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const active = scrollStore.activeProject ?? "knowledgeos";

    if (stageRef.current && !reducedMotion) {
      stageRef.current.rotation.y = THREE.MathUtils.damp(
        stageRef.current.rotation.y,
        scrollStore.pointerX * 0.12 + Math.sin(state.clock.elapsedTime * 0.18) * 0.06,
        2.4,
        dt
      );
    }

    ORDER.forEach((id, idx) => {
      const g = groupRefs.current[idx];
      if (!g) return;
      const show = active === id;
      const targetScale = show ? 1 : 0.001;
      const next = THREE.MathUtils.damp(g.scale.x, targetScale, 4.6, dt);
      g.scale.setScalar(next);
      g.visible = next > 0.02;
    });
  });

  return (
    <group ref={stageRef} position={[0.8, 0, -114]}>
      <group
        ref={(el) => {
          groupRefs.current[0] = el;
        }}
      >
        <KnowledgeOSVault reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          groupRefs.current[1] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <DevPilotCity reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          groupRefs.current[2] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <ConnectifyHall reducedMotion={reducedMotion} />
      </group>
      <group
        ref={(el) => {
          groupRefs.current[3] = el;
        }}
        visible={false}
        scale={0.001}
      >
        <CallnixResonators reducedMotion={reducedMotion} />
      </group>
    </group>
  );
}
