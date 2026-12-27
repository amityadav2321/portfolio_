"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { useTheme } from "@/lib/themeStore";
import { setSkillCluster } from "@/lib/worldState";
import { cn } from "@/lib/utils";

interface TonePalette {
  dot: string;
  text: string;
  border: string;
  glow: string;
  pill: string;
  pillLight: string;
  scan: string;
  bar: string;
  stroke: string;
  strokeLight: string;
}

const TONES: TonePalette[] = [
  {
    dot: "bg-accent-bright",
    text: "text-accent-bright",
    border: "hover:border-blue-400/60",
    glow: "rgba(47, 123, 255, 0.28)",
    pill: "border-blue-400/35 bg-blue-500/10 text-blue-100 hover:border-blue-300/70 hover:bg-blue-500/20",
    pillLight: "border-blue-600/25 bg-blue-50 text-blue-800 hover:border-blue-600/50 hover:bg-blue-100",
    scan: "via-blue-400/80",
    bar: "bg-accent-bright",
    stroke: "#64a5ff",
    strokeLight: "#1d64f2",
  },
  {
    dot: "bg-cyan-400",
    text: "text-cyan-300",
    border: "hover:border-cyan-400/60",
    glow: "rgba(76, 201, 240, 0.28)",
    pill: "border-cyan-400/35 bg-cyan-500/10 text-cyan-100 hover:border-cyan-300/70 hover:bg-cyan-500/20",
    pillLight: "border-sky-600/25 bg-sky-50 text-sky-800 hover:border-sky-600/50 hover:bg-sky-100",
    scan: "via-cyan-300/80",
    bar: "bg-cyan-400",
    stroke: "#4cc9f0",
    strokeLight: "#0284c7",
  },
  {
    dot: "bg-accent-violet",
    text: "text-accent-violet",
    border: "hover:border-indigo-400/65",
    glow: "rgba(139, 123, 255, 0.3)",
    pill: "border-indigo-400/35 bg-indigo-500/10 text-indigo-100 hover:border-indigo-300/70 hover:bg-indigo-500/20",
    pillLight: "border-indigo-600/25 bg-indigo-50 text-indigo-800 hover:border-indigo-600/50 hover:bg-indigo-100",
    scan: "via-indigo-400/80",
    bar: "bg-accent-violet",
    stroke: "#8b7bff",
    strokeLight: "#5b52d6",
  },
];

// Split all verified skills across two opposing ambient ribbons
const ALL_SKILLS = SKILL_CATEGORIES.flatMap((cat, idx) =>
  cat.items.map((name) => ({ name, catIdx: idx }))
);
const ROW_A = ALL_SKILLS.filter((_, i) => i % 2 === 0);
const ROW_B = ALL_SKILLS.filter((_, i) => i % 2 === 1);

/**
 * Interactive SVG constellation rendered when a single skill cluster is focused.
 */
function ClusterConstellation({
  title,
  items,
  stroke,
  isLight,
}: {
  title: string;
  items: string[];
  stroke: string;
  isLight: boolean;
}) {
  const cx = 210;
  const cy = 128;
  const rx = 148;
  const ry = 88;

  return (
    <svg
      viewBox="0 0 420 256"
      className="h-auto w-full max-w-[420px]"
      role="img"
      aria-label={`${title} technology constellation`}
    >
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={isLight ? "rgba(15,23,42,0.14)" : "rgba(255,255,255,0.08)"}
        strokeDasharray="4 6"
      />

      {items.map((skill, idx) => {
        const angle = (idx / items.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;
        const path = `M ${cx} ${cy} L ${x.toFixed(1)} ${y.toFixed(1)}`;
        return (
          <g key={skill}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={stroke}
              strokeOpacity={isLight ? "0.4" : "0.45"}
              strokeWidth="1.2"
            />
            <circle r="2.6" fill={stroke}>
              <animateMotion
                dur={`${2.0 + (idx % 3) * 0.45}s`}
                repeatCount="indefinite"
                path={path}
              />
            </circle>
            <circle
              cx={x}
              cy={y}
              r="5"
              fill={isLight ? "#ffffff" : "#070c18"}
              stroke={stroke}
              strokeWidth="1.5"
            />
            <text
              x={x + (Math.cos(angle) >= 0 ? 9 : -9)}
              y={y + 3}
              textAnchor={Math.cos(angle) >= 0 ? "start" : "end"}
              fill={isLight ? "#1e293b" : "#e4ecf9"}
              fontSize="10"
              fontFamily="var(--font-geist-mono), monospace"
            >
              {skill}
            </text>
          </g>
        );
      })}

      {/* Center hub */}
      <circle
        cx={cx}
        cy={cy}
        r="28"
        fill={isLight ? "#f1f5fb" : "#081122"}
        stroke={stroke}
        strokeWidth="1.8"
      />
      <text
        x={cx}
        y={cy + 3}
        textAnchor="middle"
        fill={isLight ? "#0b1220" : "#ffffff"}
        fontSize="8.5"
        letterSpacing="0.08em"
        fontFamily="var(--font-geist-mono), monospace"
      >
        {title.toUpperCase().slice(0, 8)}
      </text>
    </svg>
  );
}

/**
 * CHAMBER 04 — TECHNICAL ARSENAL (Animated Signal Matrix)
 * Syncs with the 3D titanium blade amphitheater via worldState.skillCluster.
 */
export function Skills() {
  const reducedMotion = useReducedMotion();
  const isLight = useTheme() === "light";
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handleSelect = (idx: number | null) => {
    setActiveIdx(idx);
    setSkillCluster(idx);
    if (idx !== null) {
      proceduralAudio.playChime(330 + idx * 55, 0.04);
    }
  };

  const activeCategory =
    activeIdx !== null ? SKILL_CATEGORIES[activeIdx] : null;
  const activeTone =
    activeIdx !== null ? TONES[activeIdx % TONES.length] : TONES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden border-t border-line/70 py-24 sm:py-32"
      onMouseLeave={() => setSkillCluster(activeIdx)}
    >
      {/* Cohesive midnight-navy / electric-blue / violet atmospheric wash */}
      <div
        aria-hidden="true"
        data-scrim="radial"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 48% at 20% 28%, rgba(47,123,255,0.14), transparent 70%), radial-gradient(50% 44% at 82% 72%, rgba(139,123,255,0.14), transparent 70%), linear-gradient(0deg, rgba(3,5,10,0.88) 0%, rgba(3,5,10,0.42) 55%, rgba(3,5,10,0.18) 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Top Header + Spring Sliding Category Tabs */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="04" label="Engineering Toolkit" />
            <h2
              id="skills-heading"
              className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
            >
              Technical Arsenal
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Highlight skill cluster"
            className="flex flex-wrap gap-1.5 lg:flex-nowrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeIdx === null}
              onClick={() => handleSelect(null)}
              className={cn(
                "relative whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-sm transition-colors",
                activeIdx === null
                  ? "border-transparent text-white"
                  : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
              )}
            >
              {activeIdx === null ? (
                <motion.span
                  layoutId="skills-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className={cn(
                    "absolute inset-0 -z-10 rounded-full border",
                    isLight
                      ? "border-blue-600 bg-accent shadow-[0_6px_18px_rgba(29,100,242,0.28)]"
                      : "border-line-accent bg-accent/24 shadow-[0_0_18px_rgba(47,123,255,0.3)]"
                  )}
                  aria-hidden="true"
                />
              ) : null}
              All 6
            </button>

            {SKILL_CATEGORIES.map((cat, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSkillCluster(idx)}
                  onClick={() => handleSelect(isSelected ? null : idx)}
                  className={cn(
                    "relative whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-sm transition-colors",
                    isSelected
                      ? "border-transparent text-white"
                      : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full border",
                        isLight
                          ? "border-blue-600 bg-accent shadow-[0_6px_18px_rgba(29,100,242,0.28)]"
                          : "border-line-accent bg-accent/24 shadow-[0_0_18px_rgba(47,123,255,0.3)]"
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Opposing Dual-Row Ambient Tech Ticker (hover pauses, respects reduced motion) */}
        <div
          aria-hidden="true"
          className={cn(
            "skill-marquee-wrap relative mt-10 overflow-hidden rounded-[8px] border py-3 backdrop-blur-sm",
            isLight
              ? "border-line bg-white/80 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
              : "border-line/70 bg-obsidian/55"
          )}
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className={cn(
              "flex w-max gap-2.5",
              !reducedMotion && "animate-skill-marquee-left"
            )}
          >
            {[...ROW_A, ...ROW_A].map((item, i) => {
              const tone = TONES[item.catIdx % TONES.length];
              return (
                <span
                  key={`a-${item.name}-${i}`}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px]",
                    isLight
                      ? "border-slate-900/12 bg-slate-50 text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
                      : "border-white/10 bg-[#080f1f]/90 text-ink/90"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                  {item.name}
                </span>
              );
            })}
          </div>

          <div
            className={cn(
              "mt-2.5 flex w-max gap-2.5",
              !reducedMotion && "animate-skill-marquee-right"
            )}
          >
            {[...ROW_B, ...ROW_B].map((item, i) => {
              const tone = TONES[item.catIdx % TONES.length];
              return (
                <span
                  key={`b-${item.name}-${i}`}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px]",
                    isLight
                      ? "border-slate-900/12 bg-slate-50 text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
                      : "border-white/10 bg-[#080f1f]/90 text-ink/85"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                  {item.name}
                </span>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Matrix: All 6 Animated Signal Cards OR Focused Cluster Constellation */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {activeCategory ? (
              <motion.div
                key={activeCategory.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative overflow-hidden rounded-[10px] border p-6 backdrop-blur-md sm:p-8",
                  isLight
                    ? "border-line-accent/55 bg-white/95"
                    : "border-line-accent/60 bg-[#050a16]/88"
                )}
                style={{
                  boxShadow: isLight
                    ? "0 20px 48px -22px rgba(29, 100, 242, 0.22)"
                    : `0 22px 60px -20px ${activeTone.glow}`,
                }}
              >
                {/* Sweeping top laser accent */}
                {!reducedMotion ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent to-transparent animate-skill-scan",
                      activeTone.scan
                    )}
                  />
                ) : null}

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => handleSelect(null)}
                      className="mb-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>All 6 Clusters</span>
                    </button>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn("h-2 w-2 rounded-full", activeTone.dot)}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "font-mono text-[11px] uppercase tracking-[0.16em]",
                          activeTone.text
                        )}
                      >
                        Cluster {activeCategory.index}
                      </span>
                    </div>

                    <h3 className="font-display-tight mt-2 text-3xl font-medium text-ink sm:text-4xl">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                      {activeCategory.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeCategory.items.map((skill, sIdx) => (
                        <motion.span
                          key={skill}
                          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: sIdx * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                            isLight ? activeTone.pillLight : activeTone.pill
                          )}
                        >
                          <Sparkles className="h-3 w-3 opacity-70" aria-hidden="true" />
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Animated orbiting constellation for the selected cluster */}
                  <div className="flex items-center justify-center lg:col-span-5">
                    <ClusterConstellation
                      title={activeCategory.title}
                      items={activeCategory.items.slice(0, 8)}
                      stroke={isLight ? activeTone.strokeLight : activeTone.stroke}
                      isLight={isLight}
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="all-grid"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {SKILL_CATEGORIES.map((category, idx) => {
                  const tone = TONES[idx % TONES.length];
                  return (
                    <motion.button
                      key={category.id}
                      type="button"
                      initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setSkillCluster(idx)}
                      onMouseLeave={() => setSkillCluster(null)}
                      onClick={() => handleSelect(idx)}
                      className={cn(
                        "group relative flex flex-col items-start justify-between overflow-hidden rounded-[10px] border p-5 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1",
                        isLight
                          ? "border-slate-900/15 bg-white/95 hover:border-blue-600/45 hover:bg-white"
                          : "border-line bg-[#060b18]/78 hover:bg-[#091226]/90",
                        tone.border
                      )}
                      style={{
                        boxShadow: isLight
                          ? "0 12px 30px -18px rgba(15, 23, 42, 0.16)"
                          : "0 14px 36px -22px rgba(0,0,0,0.85)",
                      }}
                    >
                      {/* Animated top laser sweep visible on hover */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-x-0 top-0 h-[1.5px] w-1/2 -translate-x-full bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                          !reducedMotion && "group-hover:animate-skill-scan",
                          tone.scan
                        )}
                      />

                      <div className="flex w-full items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn("h-1.5 w-1.5 rounded-full", tone.dot)}
                            aria-hidden="true"
                          />
                          <span
                            className={cn(
                              "font-mono text-[10px] tracking-[0.16em]",
                              tone.text
                            )}
                          >
                            {category.index}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted transition-colors group-hover:text-ink">
                          {category.items.length}
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-medium text-ink">
                        {category.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                        {category.description}
                      </p>

                      {/* Signal bar accent sweep */}
                      <div
                        aria-hidden="true"
                        className="mt-4 h-px w-full overflow-hidden bg-line"
                      >
                        <div
                          className={cn(
                            "h-full w-1/4 origin-left transition-transform duration-500 ease-out group-hover:scale-x-[4]",
                            tone.bar
                          )}
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {category.items.slice(0, 6).map((skill) => (
                          <span
                            key={skill}
                            className={cn(
                              "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] transition-colors",
                              isLight
                                ? "border-slate-900/14 bg-[#edf2fa] text-slate-800 group-hover:border-blue-600/30 group-hover:text-slate-950"
                                : "border-white/10 bg-white/[0.03] text-ink-secondary group-hover:border-white/18 group-hover:text-ink"
                            )}
                          >
                            {skill}
                          </span>
                        ))}
                        {category.items.length > 6 ? (
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]",
                              isLight ? tone.pillLight : tone.pill
                            )}
                          >
                            +{category.items.length - 6} more
                          </span>
                        ) : null}
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
