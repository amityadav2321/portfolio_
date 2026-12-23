import * as THREE from "three";

/**
 * Generates procedural honed basalt roughness CanvasTexture (zero external files).
 */
export function createBasaltRoughnessTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#b0b0b0";
  ctx.fillRect(0, 0, size, size);

  // Subtle deterministic architectural grain
  for (let i = 0; i < 4200; i += 1) {
    const x = ((i * 73) % size);
    const y = (Math.floor((i * 197.3) % size));
    const v = 148 + ((i * 37) % 68);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 1);
  }

  // Faint horizontal honed strata lines
  ctx.strokeStyle = "rgba(95,95,95,0.22)";
  for (let y = 0; y < size; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates procedural brushed anodized titanium roughness CanvasTexture.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#484848";
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 1) {
    const shade = 52 + ((y * 29) % 44);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.65)`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Lightweight custom GLSL volumetric light-shaft cone material.
 * Produces dramatic Dune / Lusion cathedral beams with zero raymarching cost.
 */
export function createVolumetricShaftMaterial(
  color = "#3b8aff",
  opacity = 0.24
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;

      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        float ndotv = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
        float edge = pow(ndotv, 1.85);
        float vertical = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
        float shimmer = 0.9 + 0.1 * sin(vUv.y * 10.0 - uTime * 0.7);
        float alpha = edge * vertical * uOpacity * shimmer;
        gl_FragColor = vec4(uColor * (0.9 + vertical * 0.5), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

/**
 * Smoked Fresnel glass shader material — crisp edge reflection without
 * expensive multi-pass transmission render targets.
 */
export function createSmokedGlassMaterial(accent = "#4a93ff"): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTint: { value: new THREE.Color("#0b1424") },
      uRim: { value: new THREE.Color(accent) },
      uOpacity: { value: 0.56 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint;
      uniform vec3 uRim;
      uniform float uOpacity;

      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalWorld), normalize(vViewDir))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.6);
        vec3 col = mix(uTint, uRim, fresnel * 0.85);
        float alpha = clamp(uOpacity * (0.45 + fresnel * 0.85), 0.16, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}
