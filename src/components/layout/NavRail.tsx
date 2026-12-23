"use client";

import { NAV_ITEMS } from "@/data/profile";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function NavRail() {
  const activeSection = useSectionSpy(SECTION_IDS);

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 min-[1560px]:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity duration-200",
                isActive
                  ? "text-accent-bright opacity-100"
                  : "text-ink-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              )}
            >
              {item.label}
            </span>
            <span
              className={cn(
                "block h-px transition-all duration-300",
                isActive
                  ? "w-7 bg-accent"
                  : "w-3 bg-line-strong group-hover:w-5 group-hover:bg-ink-secondary"
              )}
              aria-hidden="true"
            />
          </a>
        );
      })}
    </aside>
  );
}
