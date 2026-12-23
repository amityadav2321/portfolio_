"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { SKILL_CATEGORIES } from "@/data/skills";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { setSkillCluster } from "@/lib/worldState";
import { cn } from "@/lib/utils";

/**
 * CHAMBER 03 — SIGNAL MATRIX (Skills Amphitheater)
 * Upper viewport stays wide open so the semicircular titanium blade hall rises
 * dramatically behind the sleek lower-docked matrix strip.
 */
export function Skills() {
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

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative flex min-h-svh flex-col justify-between py-28 sm:py-32"
      onMouseLeave={() => setSkillCluster(activeIdx)}
    >
      {/* Top localized fade only so the blade amphitheater center shines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        style={{
          background:
            "linear-gradient(0deg, rgba(4,6,11,0.86) 0%, rgba(4,6,11,0.38) 65%, rgba(4,6,11,0) 100%)",
        }}
      />

      <div className="editorial-container relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow index="03" label="Chamber — Signal Matrix" />
          <h2
            id="skills-heading"
            className="font-display-tight mt-4 text-[clamp(2.15rem,4.4vw,3.75rem)] font-medium leading-[1.03] text-ink"
          >
            Technical Arsenal
          </h2>
        </div>

        {/* Single-row category selector that spotlights the matching 3D blade cluster */}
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
              "whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-sm transition-colors",
              activeIdx === null
                ? "border-line-accent bg-accent/18 text-ink"
                : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
            )}
          >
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
                  "whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-sm transition-colors",
                  isSelected
                    ? "border-line-accent bg-accent/18 text-ink"
                    : "border-line-strong bg-obsidian/55 text-ink-secondary hover:text-ink"
                )}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom sleek translucent stack strip exposing the 3D blade matrix above */}
      <div className="editorial-container relative z-10 mt-auto pt-16">
        {activeCategory ? (
          <div className="border border-line-accent/60 bg-obsidian/72 p-6 backdrop-blur-md">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-medium text-ink">
                <span className="mr-3 font-mono text-xs text-accent-bright">
                  {activeCategory.index}
                </span>
                {activeCategory.title}
              </h3>
              <p className="text-sm text-ink-secondary">
                {activeCategory.description}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeCategory.items.map((skill) => (
                <Tag key={skill} label={skill} tone="accent" />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px border border-line bg-line/70 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, idx) => (
              <button
                key={category.id}
                type="button"
                onMouseEnter={() => setSkillCluster(idx)}
                onMouseLeave={() => setSkillCluster(null)}
                onClick={() => handleSelect(idx)}
                className="flex flex-col items-start justify-between bg-obsidian/62 p-5 text-left backdrop-blur-sm transition-colors hover:bg-graphite/80"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-accent-bright">
                    {category.index}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-medium text-ink">
                    {category.title}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.items.slice(0, 6).map((skill) => (
                    <Tag key={skill} label={skill} />
                  ))}
                  {category.items.length > 6 ? (
                    <Tag
                      label={`+${category.items.length - 6}`}
                      tone="accent"
                    />
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
