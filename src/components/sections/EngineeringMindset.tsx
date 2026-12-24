"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  label: string;
  short: string;
  x: number;
  y: number;
  description: string;
  links: string[];
  accent?: "blue" | "violet";
}

const ARCH_NODES: ArchNode[] = [
  {
    id: "ui",
    label: "User Interface",
    short: "UI",
    x: 80,
    y: 135,
    description:
      "Accessible, responsive layouts designed around clear hierarchy and fast interaction feedback.",
    links: ["fe"],
    accent: "blue",
  },
  {
    id: "fe",
    label: "Frontend",
    short: "FE",
    x: 230,
    y: 135,
    description:
      "React / Next.js state management, typed contracts, optimistic updates, and graceful error states.",
    links: ["ui", "api"],
    accent: "blue",
  },
  {
    id: "api",
    label: "API Layer",
    short: "API",
    x: 380,
    y: 135,
    description:
      "Versioned REST endpoints, request validation, WebSocket/SSE streams, and clear response schemas.",
    links: ["fe", "auth", "svc"],
    accent: "blue",
  },
  {
    id: "auth",
    label: "Authentication",
    short: "AUTH",
    x: 380,
    y: 44,
    description:
      "JWT / OAuth session verification, protected route guards, and role-based access control.",
    links: ["api", "svc"],
    accent: "violet",
  },
  {
    id: "svc",
    label: "Backend Services",
    short: "SVC",
    x: 545,
    y: 135,
    description:
      "Modular business logic, workflow orchestration, signaling servers, and indexing jobs.",
    links: ["api", "auth", "db", "ext"],
    accent: "blue",
  },
  {
    id: "db",
    label: "Database",
    short: "DB",
    x: 705,
    y: 82,
    description:
      "Normalized relational schemas (PostgreSQL/MySQL), document stores (MongoDB), and vector search (pgvector).",
    links: ["svc"],
    accent: "blue",
  },
  {
    id: "ext",
    label: "External Integrations",
    short: "EXT",
    x: 705,
    y: 190,
    description:
      "Isolated boundaries for third-party APIs, GitHub OAuth, WebRTC signaling, or AI/RAG microservices.",
    links: ["svc"],
    accent: "violet",
  },
];

const EDGES: Array<[string, string]> = [
  ["ui", "fe"],
  ["fe", "api"],
  ["api", "auth"],
  ["api", "svc"],
  ["auth", "svc"],
  ["svc", "db"],
  ["svc", "ext"],
];

const WORKFLOW_STEPS = [
  { index: "01", title: "Understand the problem", detail: "Clarify users, constraints, edge cases, and data flow before writing code." },
  { index: "02", title: "Design the architecture", detail: "Define service boundaries, API contracts, auth model, and schema shape." },
  { index: "03", title: "Build the frontend", detail: "Create crisp, accessible, typed interfaces with predictable state." },
  { index: "04", title: "Develop APIs & backend", detail: "Implement modular services, validation, RBAC, and real-time protocols." },
  { index: "05", title: "Integrate data & services", detail: "Wire persistence, ORMs, external APIs, and isolated microservice boundaries." },
  { index: "06", title: "Test, refine & deploy", detail: "Verify types, lint, edge cases, performance, and reliable CI/CD delivery." },
];

export function EngineeringMindset() {
  const [selectedId, setSelectedId] = useState<string>("api");
  const activeNode =
    ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[2];

  const isEdgeActive = (a: string, b: string) =>
    activeNode.id === a || activeNode.id === b;

  return (
    <section
      id="mindset"
      aria-labelledby="mindset-heading"
      className="relative flex min-h-svh flex-col justify-center border-t border-line/70 py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(78% 72% at 50% 50%, rgba(3,5,10,0.82) 0%, rgba(3,5,10,0.52) 68%, rgba(3,5,10,0.18) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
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
          <p className="max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
            An illustrative model of how I structure full-stack applications
            from interface down to persistence and external services.
          </p>
        </div>

        {/* Interactive Animated System Architecture Graph */}
        <div className="mt-12 border border-line bg-obsidian/72 backdrop-blur-md">
          <div className="overflow-x-auto px-4 pt-6 pb-4 sm:px-8">
            <svg
              viewBox="0 0 800 240"
              className="h-auto min-w-[640px] w-full"
              role="img"
              aria-label="Interactive illustrative full-stack architecture diagram"
            >
              <defs>
                <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Edges + subtle traveling signal pulses */}
              {EDGES.map(([fromId, toId], idx) => {
                const a = ARCH_NODES.find((n) => n.id === fromId);
                const b = ARCH_NODES.find((n) => n.id === toId);
                if (!a || !b) return null;
                const active = isEdgeActive(fromId, toId);
                const strokeColor = active
                  ? a.accent === "violet" || b.accent === "violet"
                    ? "#8b7bff"
                    : "#64a5ff"
                  : "rgba(255,255,255,0.14)";
                return (
                  <g key={`${fromId}-${toId}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={strokeColor}
                      strokeWidth={active ? 1.8 : 1}
                      strokeDasharray={active ? "none" : "4 5"}
                    />
                    {active ? (
                      <circle r="3" fill={strokeColor} filter="url(#nodeGlow)">
                        <animateMotion
                          dur={`${1.6 + (idx % 3) * 0.35}s`}
                          repeatCount="indefinite"
                          path={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                        />
                      </circle>
                    ) : null}
                  </g>
                );
              })}

              {/* Interactive Nodes */}
              {ARCH_NODES.map((node) => {
                const isSelected = node.id === selectedId;
                const isLinked = activeNode.links.includes(node.id);
                const ringColor =
                  node.accent === "violet" ? "#8b7bff" : "#2f7bff";

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: ${node.description}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedId(node.id);
                      proceduralAudio.playChime(440, 0.035);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      r={isSelected ? 28 : isLinked ? 23 : 20}
                      fill={isSelected ? "rgba(47,123,255,0.16)" : "#080d18"}
                      stroke={
                        isSelected
                          ? ringColor
                          : isLinked
                            ? "rgba(100,165,255,0.6)"
                            : "rgba(255,255,255,0.22)"
                      }
                      strokeWidth={isSelected ? 1.8 : 1}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSelected ? "#f4f6fb" : "#a7b4c9"}
                      fontSize="9.5"
                      fontFamily="var(--font-geist-mono), monospace"
                      letterSpacing="0.08em"
                    >
                      {node.short}
                    </text>
                    <text
                      y={node.id === "auth" ? -33 : 36}
                      textAnchor="middle"
                      fill={isSelected ? "#f4f6fb" : "#8a98b0"}
                      fontSize="10.5"
                      fontFamily="var(--font-geist-sans), sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Node Inspector Bar */}
          <div className="flex flex-col gap-2 border-t border-line bg-obsidian/85 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  activeNode.accent === "violet"
                    ? "bg-accent-violet"
                    : "bg-accent-bright"
                )}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                {activeNode.label}
              </span>
            </div>
            <p className="max-w-2xl text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {activeNode.description}
            </p>
          </div>
        </div>

        {/* 6-Step Disciplined Engineering Workflow */}
        <div className="mt-8 grid grid-cols-1 gap-px border border-line bg-line/70 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.index}
              className="bg-obsidian/68 p-5 backdrop-blur-sm transition-colors hover:bg-graphite/80"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] text-accent-bright">
                {step.index}
              </span>
              <h3 className="font-display mt-2 text-base font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
