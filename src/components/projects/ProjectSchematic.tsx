import type { ProjectSculptureId } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectSchematicProps {
  slug: ProjectSculptureId;
  className?: string;
}

export function ProjectSchematic({ slug, className }: ProjectSchematicProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/7] w-full items-center justify-center overflow-hidden border border-line bg-obsidian/92 p-4 sm:p-6",
        className
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-architectural-grid opacity-35"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(65% 85% at 50% 50%, rgba(47,123,255,0.2), transparent 72%)",
        }}
      />

      {slug === "knowledgeos" ? (
        <svg viewBox="0 0 360 150" className="relative h-full w-full max-w-[460px]" fill="none">
          {[104, 88, 72, 56, 40].map((y, idx) => (
            <g key={y}>
              <polygon
                points={`180,${y - 16} 262,${y} 180,${y + 16} 98,${y}`}
                fill={idx === 2 ? "rgba(47,123,255,0.16)" : "rgba(13,16,22,0.85)"}
                stroke={idx === 2 ? "#5da0ff" : "rgba(255,255,255,0.18)"}
                strokeWidth={idx === 2 ? "1.3" : "0.9"}
              />
            </g>
          ))}
          <line x1="180" y1="18" x2="180" y2="132" stroke="#5da0ff" strokeWidth="1.2" strokeDasharray="3 4" />
        </svg>
      ) : null}

      {slug === "connectify" ? (
        <svg viewBox="0 0 360 150" className="relative h-full w-full max-w-[460px]" fill="none">
          <path d="M 96 75 Q 180 18 264 75" stroke="#5da0ff" strokeWidth="1.4" />
          <path d="M 96 75 Q 180 132 264 75" stroke="rgba(47,123,255,0.45)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="96" y1="75" x2="264" y2="75" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <circle cx="96" cy="75" r="22" fill="#0d1320" stroke="#5da0ff" strokeWidth="1.2" />
          <circle cx="264" cy="75" r="22" fill="#0d1320" stroke="#5da0ff" strokeWidth="1.2" />
          <circle cx="180" cy="46" r="4.5" fill="#9cc5ff" />
          <circle cx="96" cy="75" r="5" fill="#2f7bff" />
          <circle cx="264" cy="75" r="5" fill="#2f7bff" />
        </svg>
      ) : null}

      {slug === "devpilot" ? (
        <svg viewBox="0 0 360 150" className="relative h-full w-full max-w-[460px]" fill="none">
          <line x1="56" y1="118" x2="304" y2="118" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          {[
            { x: 74, h: 36, a: false },
            { x: 102, h: 64, a: false },
            { x: 130, h: 48, a: true },
            { x: 158, h: 86, a: true },
            { x: 186, h: 72, a: false },
            { x: 214, h: 52, a: true },
            { x: 242, h: 78, a: false },
            { x: 270, h: 42, a: false },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={118 - b.h}
              width="16"
              height={b.h}
              fill={b.a ? "rgba(47,123,255,0.22)" : "rgba(255,255,255,0.04)"}
              stroke={b.a ? "#5da0ff" : "rgba(255,255,255,0.18)"}
              strokeWidth="1"
            />
          ))}
          <line x1="166" y1="18" x2="166" y2="128" stroke="#5da0ff" strokeWidth="1.2" opacity="0.7" />
        </svg>
      ) : null}

      {slug === "callnix" ? (
        <svg viewBox="0 0 360 150" className="relative h-full w-full max-w-[460px]" fill="none">
          <ellipse cx="180" cy="75" rx="96" ry="52" stroke="rgba(47,123,255,0.28)" strokeWidth="1" />
          <ellipse cx="180" cy="75" rx="70" ry="38" stroke="rgba(93,160,255,0.52)" strokeWidth="1.1" />
          <ellipse cx="180" cy="75" rx="44" ry="24" stroke="#5da0ff" strokeWidth="1.3" />
          <circle cx="180" cy="75" r="9" fill="#2f7bff" />
          <circle cx="180" cy="75" r="3.5" fill="#d9e8ff" />
        </svg>
      ) : null}

      <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted">
        Architectural Schematic
      </span>
    </div>
  );
}
