import * as THREE from "three";

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8);

    // Subtle vertical scanline pulse traveling along the core spine
    float scanPos = fract(uTime * 0.14);
    float scan = smoothstep(0.18, 0.0, abs(vUv.y - scanPos));
    float fineLines = 0.88 + 0.12 * sin(vUv.y * 90.0 - uTime * 1.4);

    // Gentle center luminance falloff
    float coreBand = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.5, vUv.y);

    vec3 col = mix(uBaseColor, uAccentColor, fresnel * 0.72 + scan * 0.55);
    col += uAccentColor * (coreBand * 0.18 + fresnel * 0.48) * uIntensity;
    col *= fineLines;

    float alpha = clamp(0.42 + fresnel * 0.45 + scan * 0.3, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

const EDGE_GLOW_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const EDGE_GLOW_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uPower;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
    float rim = pow(1.0 - ndotv, uPower);
    float edgeFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    gl_FragColor = vec4(uColor, rim * uOpacity * edgeFade);
  }
`;

export function createCorePulseMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color("#071429") },
      uAccentColor: { value: new THREE.Color("#3b8aff") },
      uIntensity: { value: 1.0 },
    },
    vertexShader: CORE_VERTEX_SHADER,
    fragmentShader: CORE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

export function createRimGlowMaterial(
  color = "#2f7bff",
  opacity = 0.22,
  power = 3.2
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uPower: { value: power },
    },
    vertexShader: EDGE_GLOW_VERTEX_SHADER,
    fragmentShader: EDGE_GLOW_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}
