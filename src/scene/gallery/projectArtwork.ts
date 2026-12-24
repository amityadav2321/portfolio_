import * as THREE from "three";
import type { ProjectItem, ProjectSculptureId } from "@/types/portfolio";

const WIDTH = 1024;
const HEIGHT = 640;

function drawGrid(ctx: CanvasRenderingContext2D, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = 0; x <= WIDTH; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= HEIGHT; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
    ctx.stroke();
  }
}

function drawKnowledgeOSArtwork(ctx: CanvasRenderingContext2D) {
  const nodes = [
    [260, 210, 18],
    [430, 155, 22],
    [620, 215, 26],
    [770, 175, 16],
    [350, 325, 20],
    [540, 310, 30],
    [710, 345, 20],
    [830, 285, 14],
    [480, 425, 18],
  ];
  const links = [
    [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 7],
    [4, 5], [5, 6], [6, 7], [4, 8], [5, 8], [6, 8],
  ];

  // Pathway lines
  ctx.strokeStyle = "rgba(100,165,255,0.45)";
  ctx.lineWidth = 2;
  links.forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });

  // Document strata card echoes
  ctx.strokeStyle = "rgba(139,123,255,0.32)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.strokeRect(580 + i * 16, 110 + i * 12, 160, 88);
  }

  // Glowing knowledge nodes
  nodes.forEach(([x, y, r], i) => {
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r * 2.1);
    grad.addColorStop(0, i === 5 ? "rgba(139,123,255,0.9)" : "rgba(93,168,255,0.85)");
    grad.addColorStop(1, "rgba(47,123,255,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0a162b";
    ctx.strokeStyle = i === 5 ? "#8b7bff" : "#64a5ff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}

function drawDevPilotArtwork(ctx: CanvasRenderingContext2D) {
  // Repository tree left pane
  ctx.strokeStyle = "rgba(100,165,255,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(560, 120, 390, 310);

  const lines = [
    [590, 165, 110, "#64a5ff"],
    [618, 200, 175, "#a7b4c9"],
    [618, 232, 140, "#8b7bff"],
    [646, 264, 195, "#64a5ff"],
    [646, 296, 155, "#a7b4c9"],
    [618, 328, 210, "#64a5ff"],
    [590, 360, 130, "#8b7bff"],
    [618, 392, 160, "#a7b4c9"],
  ] as const;

  lines.forEach(([x, y, w, color]) => {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(x, y, w, 6);
  });
  ctx.globalAlpha = 1;

  // Vector cluster matrix bars
  for (let i = 0; i < 12; i += 1) {
    const h = 48 + ((i * 53) % 190);
    const x = 150 + i * 32;
    const isHot = i === 4 || i === 7 || i === 9;
    const grad = ctx.createLinearGradient(0, 380 - h, 0, 380);
    grad.addColorStop(0, isHot ? "#8b7bff" : "#64a5ff");
    grad.addColorStop(1, "rgba(15,32,68,0.15)");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 380 - h, 20, h);
  }

  // Indexing laser sweep line
  ctx.strokeStyle = "#64a5ff";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(410, 96);
  ctx.lineTo(410, 420);
  ctx.stroke();
}

function drawConnectifyArtwork(ctx: CanvasRenderingContext2D) {
  const left = { x: 280, y: 270 };
  const right = { x: 750, y: 270 };

  // Multiple curved live message arcs
  const curves = [
    [515, 95, "#64a5ff", 3],
    [515, 195, "#8b7bff", 2.2],
    [515, 345, "#4a93ff", 2],
    [515, 445, "#64a5ff", 2.2],
  ] as const;

  curves.forEach(([cy, cxOffset, color, lw]) => {
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.quadraticCurveTo(515, cy + (cxOffset > 300 ? 10 : -10), right.x, right.y);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Satellite user nodes
  const sats = [
    [430, 175], [610, 180], [450, 365], [600, 355], [515, 270],
  ];
  sats.forEach(([x, y]) => {
    ctx.fillStyle = "#dcebff";
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Twin primary identity hubs
  [left, right].forEach((p, idx) => {
    const g = ctx.createRadialGradient(p.x, p.y, 8, p.x, p.y, 110);
    g.addColorStop(0, idx === 0 ? "rgba(47,123,255,0.55)" : "rgba(139,123,255,0.55)");
    g.addColorStop(1, "rgba(47,123,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 110, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#081226";
    ctx.strokeStyle = idx === 0 ? "#64a5ff" : "#8b7bff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}

function drawCallnixArtwork(ctx: CanvasRenderingContext2D) {
  const cx = 540;
  const cy = 265;

  // Concentric WebRTC acoustic rings
  [70, 120, 170, 220, 270].forEach((r, idx) => {
    ctx.strokeStyle = idx % 2 === 0 ? "#4cc9f0" : "#64a5ff";
    ctx.globalAlpha = 0.78 - idx * 0.13;
    ctx.lineWidth = idx === 0 ? 3.5 : 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.15, r * 0.68, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Virtual peer room window tiles
  const rooms = [
    [130, 140], [740, 140], [130, 285], [740, 285],
  ];
  rooms.forEach(([x, y]) => {
    ctx.fillStyle = "rgba(12,24,46,0.78)";
    ctx.strokeStyle = "rgba(76,201,240,0.45)";
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, 165, 98);
    ctx.strokeRect(x, y, 165, 98);

    ctx.fillStyle = "#4cc9f0";
    ctx.beginPath();
    ctx.arc(x + 24, y + 24, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Central audio signal bar wave
  for (let i = -8; i <= 8; i += 1) {
    const h = 16 + Math.cos(i * 0.45) * 34;
    ctx.fillStyle = "#9be7ff";
    ctx.fillRect(cx + i * 10 - 2, cy - h / 2, 4, h);
  }
}

function renderArtworkCanvas(project: ProjectItem): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Deep midnight navy studio backdrop
  const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  bg.addColorStop(0, "#050914");
  bg.addColorStop(0.55, "#091326");
  bg.addColorStop(1, "#0d0c21");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  drawGrid(ctx, "rgba(255,255,255,0.045)");

  // Corner glow wash
  const glow = ctx.createRadialGradient(
    WIDTH * 0.72,
    HEIGHT * 0.35,
    40,
    WIDTH * 0.72,
    HEIGHT * 0.35,
    420
  );
  const hueColor =
    project.slug === "callnix"
      ? "rgba(76,201,240,0.28)"
      : project.slug === "connectify"
        ? "rgba(139,123,255,0.26)"
        : "rgba(47,123,255,0.32)";
  glow.addColorStop(0, hueColor);
  glow.addColorStop(1, "rgba(5,9,20,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Project-specific artwork
  const drawMap: Record<ProjectSculptureId, (c: CanvasRenderingContext2D) => void> = {
    knowledgeos: drawKnowledgeOSArtwork,
    devpilot: drawDevPilotArtwork,
    connectify: drawConnectifyArtwork,
    callnix: drawCallnixArtwork,
  };
  const drawFn = drawMap[project.slug as ProjectSculptureId] ?? drawKnowledgeOSArtwork;
  drawFn(ctx);

  // Bottom dark gradient scrim for razor-sharp exhibit label readability
  const scrim = ctx.createLinearGradient(0, HEIGHT * 0.52, 0, HEIGHT);
  scrim.addColorStop(0, "rgba(3,5,10,0)");
  scrim.addColorStop(1, "rgba(3,5,10,0.92)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, HEIGHT * 0.52, WIDTH, HEIGHT * 0.48);

  // Editorial exhibit typography baked directly onto the 3D card surface
  ctx.fillStyle = "#64a5ff";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`${project.index}  /  ${project.accentLabel}`, 48, 62);

  ctx.fillStyle = "#f4f6fb";
  ctx.font = "600 68px system-ui, -apple-system, sans-serif";
  ctx.fillText(project.title, 48, HEIGHT - 96);

  ctx.fillStyle = "#a7b4c9";
  ctx.font = "400 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(project.subtitle, 48, HEIGHT - 52);

  // Crisp hairline frame
  ctx.strokeStyle = "rgba(100,165,255,0.5)";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, WIDTH - 4, HEIGHT - 4);

  return canvas;
}

export function createProjectTexture(project: ProjectItem): THREE.CanvasTexture | null {
  const canvas = renderArtworkCanvas(project);
  if (!canvas) return null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
