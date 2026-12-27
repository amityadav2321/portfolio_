"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useTheme } from "@/lib/themeStore";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { cn } from "@/lib/utils";

type NodeId = "ui" | "fe" | "api" | "auth" | "svc" | "db" | "ext";

interface ArchNode {
  id: NodeId;
  step: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: "blue" | "violet" | "cyan";
  description: string;
  detail: string;
  linkedStep: number;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: "ui",
    step: "01",
    label: "Client / UI",
    sublabel: "Browser · Mobile",
    x: 24,
    y: 122,
    w: 118,
    h: 64,
    tone: "blue",
    description: "User interaction triggers a state update or server request.",
    detail: "Accessible HTML, responsive layout, optimistic feedback.",
    linkedStep: 0,
  },
  {
    id: "fe",
    step: "02",
    label: "Frontend",
    sublabel: "React · Next.js",
    x: 170,
    y: 122,
    w: 122,
    h: 64,
    tone: "blue",
    description: "Typed client layer dispatches HTTP/WS calls and handles UI state.",
    detail: "Components, Redux / hooks, validation & error boundaries.",
    linkedStep: 2,
  },
  {
    id: "api",
    step: "03",
    label: "API Gateway",
    sublabel: "REST · WS · SSE",
    x: 364,
    y: 122,
    w: 128,
    h: 64,
    tone: "blue",
    description: "Validates payloads, routes endpoints, and applies rate/error contracts.",
    detail: "Clean DTOs, structured HTTP status codes, streaming routes.",
    linkedStep: 3,
  },
  {
    id: "auth",
    step: "GUARD",
    label: "Auth & RBAC",
    sublabel: "JWT · OAuth",
    x: 364,
    y: 22,
    w: 128,
    h: 58,
    tone: "violet",
    description: "Verifies token signature, session identity, and role permissions before execution.",
    detail: "Protected routes, OAuth handshake, policy-based access.",
    linkedStep: 1,
  },
  {
    id: "svc",
    step: "04",
    label: "Backend Service",
    sublabel: "Node · Spring Boot",
    x: 534,
    y: 122,
    w: 140,
    h: 64,
    tone: "blue",
    description: "Runs core domain logic, workflow orchestration, and signaling coordination.",
    detail: "Modular controllers, services, audit logging & business rules.",
    linkedStep: 3,
  },
  {
    id: "db",
    step: "05A",
    label: "Database",
    sublabel: "Postgres · MongoDB",
    x: 734,
    y: 56,
    w: 142,
    h: 62,
    tone: "cyan",
    description: "Persists relational records, documents, indexes, and vector embeddings.",
    detail: "Prisma / Hibernate / JPA, transactions & pgvector search.",
    linkedStep: 4,
  },
  {
    id: "ext",
    step: "05B",
    label: "Services & RT",
    sublabel: "WebRTC · AI/RAG",
    x: 734,
    y: 184,
    w: 142,
    h: 62,
    tone: "violet",
    description: "Communicates across clean boundaries with Socket.IO, WebRTC, or external APIs.",
    detail: "SDP/ICE signaling, GitHub OAuth, isolated AI microservices.",
    linkedStep: 4,
  },
];

interface FlowPath {
  id: string;
  from: NodeId;
  to: NodeId;
  d: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  tone: "blue" | "violet" | "cyan" | "return";
  dashed?: boolean;
}

const FLOW_PATHS: FlowPath[] = [
  {
    id: "ui-fe",
    from: "ui",
    to: "fe",
    d: "M 142 154 L 170 154",
    tone: "blue",
  },
  {
    id: "fe-api",
    from: "fe",
    to: "api",
    d: "M 292 154 L 364 154",
    label: "HTTP / WS",
    labelX: 328,
    labelY: 143,
    tone: "blue",
  },
  {
    id: "api-auth",
    from: "api",
    to: "auth",
    d: "M 412 122 L 412 80",
    label: "Verify",
    labelX: 386,
    labelY: 103,
    tone: "violet",
    dashed: true,
  },
  {
    id: "auth-api",
    from: "auth",
    to: "api",
    d: "M 442 80 L 442 122",
    label: "OK",
    labelX: 462,
    labelY: 103,
    tone: "violet",
  },
  {
    id: "api-svc",
    from: "api",
    to: "svc",
    d: "M 492 154 L 534 154",
    tone: "blue",
  },
  {
    id: "svc-db",
    from: "svc",
    to: "db",
    d: "M 674 142 C 704 142, 702 87, 734 87",
    label: "Query",
    labelX: 702,
    labelY: 96,
    tone: "cyan",
  },
  {
    id: "svc-ext",
    from: "svc",
    to: "ext",
    d: "M 674 168 C 704 168, 702 215, 734 215",
    label: "Event",
    labelX: 702,
    labelY: 204,
    tone: "violet",
  },
  {
    id: "response-return",
    from: "svc",
    to: "fe",
    d: "M 604 186 C 604 266, 231 266, 231 186",
    label: "JSON / SSE / Live Response → UI Update",
    labelX: 418,
    labelY: 256,
    tone: "return",
    dashed: true,
  },
];

// Live request walkthrough sequence
const TRACE_SEQUENCE: NodeId[] = ["ui", "fe", "api", "auth", "svc", "db", "ext"];

const WORKFLOW_STEPS = [
  {
    index: "01",
    title: "Understand Problem",
    detail: "Clarify users, edge cases, constraints & data flow before coding.",
    targetNode: "ui" as NodeId,
  },
  {
    index: "02",
    title: "Design Architecture",
    detail: "Define API contracts, auth model, service boundaries & schema.",
    targetNode: "auth" as NodeId,
  },
  {
    index: "03",
    title: "Build Frontend",
    detail: "Create crisp, accessible, typed React/Next.js UI & state.",
    targetNode: "fe" as NodeId,
  },
  {
    index: "04",
    title: "Build APIs & Backend",
    detail: "Write modular endpoints, validation, RBAC & real-time logic.",
    targetNode: "svc" as NodeId,
  },
  {
    index: "05",
    title: "Integrate Data & Services",
    detail: "Wire DBs, ORMs, WebRTC/Socket.IO & isolated microservices.",
    targetNode: "db" as NodeId,
  },
  {
    index: "06",
    title: "Test, Refine & Deploy",
    detail: "Verify types, lint, edge cases, CI/CD & cloud delivery.",
    targetNode: "ext" as NodeId,
  },
];

export function EngineeringMindset() {
  const isLight = useTheme() === "light";
  const [selectedId, setSelectedId] = useState<NodeId>("api");
  const [playing, setPlaying] = useState(true);

  // Subtle automatic step-through trace so visitors immediately see the live workflow
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = TRACE_SEQUENCE.indexOf(prev);
        return TRACE_SEQUENCE[(idx + 1) % TRACE_SEQUENCE.length];
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing]);

  const activeNode =
    ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[2];

  const handleSelectNode = (nodeId: NodeId) => {
    setPlaying(false);
    setSelectedId(nodeId);
    proceduralAudio.playChime(440, 0.035);
  };

  const isPathHighlighted = (path: FlowPath) =>
    path.from === selectedId || path.to === selectedId;

  const getToneColor = (tone: FlowPath["tone"]) => {
    if (tone === "violet") return "#8b7bff";
    if (tone === "cyan") return "#4cc9f0";
    if (tone === "return") return "#5da8ff";
    return "#64a5ff";
  };

  return (
    <section
      id="mindset"
      aria-labelledby="mindset-heading"
      className="relative flex min-h-svh flex-col justify-center border-t border-line/70 py-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(80% 72% at 50% 50%, rgba(244,247,252,0.88) 0%, rgba(244,247,252,0.6) 70%, rgba(244,247,252,0.22) 100%)"
            : "radial-gradient(80% 72% at 50% 50%, rgba(3,5,10,0.84) 0%, rgba(3,5,10,0.54) 70%, rgba(3,5,10,0.18) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Header + Trace Control */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="02" label="Engineering Mindset" />
            <h2
              id="mindset-heading"
              className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
            >
              How I build systems.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="max-w-sm text-xs leading-relaxed text-ink-secondary">
              Illustrative end-to-end request flow from client action through
              auth, backend logic, data &amp; deployment.
            </p>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line-accent bg-accent/14 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-accent/24"
            >
              {playing ? (
                <Pause className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              )}
              <span>{playing ? "Pause Trace" : "Trace Flow"}</span>
            </button>
          </div>
        </div>

        {/* Live Request Flow Pipeline Diagram */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-line bg-[#040812]/88 backdrop-blur-md">
          {/* Diagram top legend bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            <span>Request Lifecycle Flow</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" aria-hidden="true" />
                Core Path
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-violet" aria-hidden="true" />
                Auth / External
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                Persistence
              </span>
            </div>
          </div>

          <div className="overflow-x-auto px-3 pt-5 pb-3 sm:px-6">
            <svg
              viewBox="0 0 900 306"
              className="h-auto w-full min-w-[600px] md:min-w-0"
              role="img"
              aria-label="Interactive end-to-end full-stack request flow diagram"
            >
              <defs>
                <marker
                  id="arrowBlue"
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#64a5ff" />
                </marker>
                <marker
                  id="arrowViolet"
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#8b7bff" />
                </marker>
                <marker
                  id="arrowCyan"
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#4cc9f0" />
                </marker>
                <marker
                  id="arrowMuted"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="rgba(255,255,255,0.28)" />
                </marker>
                <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Deployment Infrastructure Foundation Rail */}
              <rect
                x="24"
                y="272"
                width="852"
                height="24"
                rx="4"
                fill={isLight ? "rgba(29,100,242,0.06)" : "rgba(47,123,255,0.06)"}
                stroke={isLight ? "rgba(29,100,242,0.28)" : "rgba(100,165,255,0.24)"}
                strokeWidth="1"
              />
              <text
                x="450"
                y="287"
                textAnchor="middle"
                fill={isLight ? "#334155" : "#8a98b0"}
                fontSize="9"
                fontFamily="var(--font-geist-mono), monospace"
                letterSpacing="0.14em"
              >
                06 · INFRASTRUCTURE &amp; DELIVERY — GIT → GITHUB ACTIONS CI/CD → DOCKER → AWS EC2 / VERCEL
              </text>

              {/* Flow Connectors + Animated Packets */}
              {FLOW_PATHS.map((path, idx) => {
                const active = isPathHighlighted(path);
                const color = active
                  ? getToneColor(path.tone)
                  : isLight
                    ? "rgba(12,19,34,0.24)"
                    : "rgba(255,255,255,0.2)";
                const marker = active
                  ? path.tone === "violet"
                    ? "url(#arrowViolet)"
                    : path.tone === "cyan"
                      ? "url(#arrowCyan)"
                      : "url(#arrowBlue)"
                  : "url(#arrowMuted)";

                return (
                  <g key={path.id}>
                    <path
                      d={path.d}
                      fill="none"
                      stroke={color}
                      strokeWidth={active ? 2 : 1.15}
                      strokeDasharray={path.dashed ? "5 5" : "none"}
                      markerEnd={marker}
                      style={{ transition: "stroke 240ms ease, stroke-width 240ms ease" }}
                    />

                    {/* Subtle traveling request pulse along highlighted paths */}
                    {active ? (
                      <circle r="3.4" fill={color} filter="url(#pulseGlow)">
                        <animateMotion
                          dur={`${1.5 + (idx % 3) * 0.35}s`}
                          repeatCount="indefinite"
                          path={path.d}
                        />
                      </circle>
                    ) : null}

                    {path.label && path.labelX && path.labelY ? (
                      <text
                        x={path.labelX}
                        y={path.labelY}
                        textAnchor="middle"
                        fill={
                          active
                            ? isLight
                              ? "#0c1322"
                              : "#dcebff"
                            : isLight
                              ? "#475569"
                              : "#7c8aa3"
                        }
                        fontSize={path.id === "fe-api" ? "7.8" : "8.5"}
                        fontFamily="var(--font-geist-mono), monospace"
                        letterSpacing={path.id === "fe-api" ? "0.02em" : "0.06em"}
                      >
                        {path.label}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* Interactive System Nodes (Rounded Architectural Boxes) */}
              {ARCH_NODES.map((node) => {
                const isSelected = node.id === selectedId;
                const strokeActive =
                  node.tone === "violet"
                    ? isLight
                      ? "#5b52d6"
                      : "#8b7bff"
                    : node.tone === "cyan"
                      ? isLight
                        ? "#0284c7"
                        : "#4cc9f0"
                      : isLight
                        ? "#1d64f2"
                        : "#64a5ff";

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.step} ${node.label}: ${node.description}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectNode(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectNode(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={node.h}
                      rx="7"
                      fill={
                        isSelected
                          ? node.tone === "violet"
                            ? isLight
                              ? "rgba(99,91,255,0.12)"
                              : "rgba(139,123,255,0.18)"
                            : node.tone === "cyan"
                              ? isLight
                                ? "rgba(2,132,199,0.1)"
                                : "rgba(76,201,240,0.16)"
                              : isLight
                                ? "rgba(29,100,242,0.11)"
                                : "rgba(47,123,255,0.2)"
                          : isLight
                            ? "#ffffff"
                            : "#080e1c"
                      }
                      stroke={
                        isSelected
                          ? strokeActive
                          : isLight
                            ? "rgba(12,19,34,0.18)"
                            : "rgba(255,255,255,0.18)"
                      }
                      strokeWidth={isSelected ? 1.8 : 1}
                    />

                    {/* Step chip */}
                    <text
                      x={node.x + 12}
                      y={node.y + 18}
                      fill={isSelected ? strokeActive : isLight ? "#52627a" : "#8a98b0"}
                      fontSize="8.5"
                      fontFamily="var(--font-geist-mono), monospace"
                      letterSpacing="0.12em"
                    >
                      {node.step}
                    </text>

                    {/* Active pulse dot */}
                    <circle
                      cx={node.x + node.w - 13}
                      cy={node.y + 14}
                      r="3"
                      fill={
                        isSelected
                          ? strokeActive
                          : isLight
                            ? "rgba(12,19,34,0.18)"
                            : "rgba(255,255,255,0.16)"
                      }
                    />

                    {/* Title */}
                    <text
                      x={node.x + 12}
                      y={node.y + 38}
                      fill={
                        isSelected
                          ? isLight
                            ? "#0c1322"
                            : "#ffffff"
                          : isLight
                            ? "#1e293b"
                            : "#dce4f2"
                      }
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-space-grotesk), sans-serif"
                    >
                      {node.label}
                    </text>

                    {/* Tech sublabel */}
                    <text
                      x={node.x + 12}
                      y={node.y + 52}
                      fill={isLight ? "#52627a" : "#8a98b0"}
                      fontSize="8.5"
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Stage Readout */}
          <div className="flex flex-col gap-2 border-t border-line bg-obsidian/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "rounded-[2px] border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em]",
                  activeNode.tone === "violet"
                    ? "border-line-violet bg-accent-violet/15 text-accent-violet"
                    : activeNode.tone === "cyan"
                      ? "border-cyan-400/45 bg-cyan-500/15 text-cyan-200"
                      : "border-line-accent bg-accent/15 text-accent-bright"
                )}
              >
                {activeNode.step}
              </span>
              <span className="font-display text-base font-medium text-ink">
                {activeNode.label}
              </span>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-ink/90 sm:text-sm">{activeNode.description}</p>
              <p className="mt-0.5 font-mono text-[10px] text-ink-muted">{activeNode.detail}</p>
            </div>
          </div>
        </div>

        {/* Connected 6-Step Engineering Workflow Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isLinked = activeNode.linkedStep === idx;
            return (
              <button
                key={step.index}
                type="button"
                onClick={() => handleSelectNode(step.targetNode)}
                className={cn(
                  "group relative flex flex-col items-start border p-4 text-left backdrop-blur-sm transition-colors",
                  isLinked
                    ? "border-line-accent bg-accent/12"
                    : "border-line bg-obsidian/68 hover:border-line-strong hover:bg-graphite/80"
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-[11px] tracking-[0.14em]",
                      isLinked ? "text-accent-bright" : "text-ink-muted"
                    )}
                  >
                    {step.index}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 ? (
                    <ArrowRight
                      className={cn(
                        "hidden h-3 w-3 lg:block",
                        isLinked ? "text-accent-bright" : "text-ink-muted/60"
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <h3 className="font-display mt-2 text-sm font-medium leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-ink-secondary">
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
