"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";
import { setHighlightedLayer } from "@/lib/scrollStore";
import { cn } from "@/lib/utils";

const CATEGORY_TO_SLAB: Record<string, number> = {
  languages: 2,
  frontend: 0,
  backend: 1,
  databases: 3,
  "cloud-devops": 3,
  tools: 2,
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("all");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-skills-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCategoryFocus = (id: string) => {
    const slab = CATEGORY_TO_SLAB[id];
    setHighlightedLayer(slab ?? null);
  };

  const handleFilterClick = (id: string) => {
    setSelectedId(id);
    if (id === "all") {
      setHighlightedLayer(null);
    } else {
      handleCategoryFocus(id);
    }
  };

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-line bg-obsidian/78 py-24 backdrop-blur-[2px] sm:py-32"
      onMouseLeave={() => {
        if (selectedId === "all") setHighlightedLayer(null);
      }}
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div data-skills-reveal>
              <Eyebrow index="03" label="Skills" />
            </div>
            <h2
              id="skills-heading"
              data-skills-reveal
              className="font-display-tight mt-5 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] text-ink"
            >
              Technical Foundation
            </h2>
          </div>

          {/* Interactive category filter rail */}
          <div
            data-skills-reveal
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 lg:flex-nowrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              onClick={() => handleFilterClick("all")}
              className={cn(
                "relative whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                selectedId === "all"
                  ? "border-line-accent bg-accent/12 text-ink"
                  : "border-line text-ink-secondary hover:border-line-strong hover:text-ink"
              )}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterClick(category.id)}
                  onMouseEnter={() => handleCategoryFocus(category.id)}
                  className={cn(
                    "relative whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                    isSelected
                      ? "border-line-accent bg-accent/12 text-ink"
                      : "border-line text-ink-secondary hover:border-line-strong hover:text-ink"
                  )}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-skills-reveal
          className={cn(
            "mt-12 grid gap-px border border-line bg-line",
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout={!reducedMotion}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => handleCategoryFocus(category.id)}
                onFocus={() => handleCategoryFocus(category.id)}
                className="group flex flex-col justify-between bg-obsidian/92 p-7 transition-colors hover:bg-graphite/95"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-accent-bright">
                      {category.index}
                    </span>
                    <span
                      className="h-px w-5 bg-line-strong transition-all duration-300 group-hover:w-8 group-hover:bg-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display mt-3 text-xl font-medium text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <Tag key={skill} label={skill} />
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
