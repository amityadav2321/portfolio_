"use client";

import { useEffect, useState } from "react";
import { setActiveSection, subscribeActiveSection } from "@/lib/scrollStore";
import type { SectionId } from "@/types/portfolio";

export function useSectionSpy(sectionIds: SectionId[]): SectionId {
  const [active, setActive] = useState<SectionId>(sectionIds[0] ?? "hero");

  useEffect(() => {
    const unsubscribe = subscribeActiveSection(setActive);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return unsubscribe;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [sectionIds]);

  return active;
}
