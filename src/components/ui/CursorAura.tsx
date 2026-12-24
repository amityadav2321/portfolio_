"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Non-intrusive trailing halo cursor enhancement for desktop mouse users.
 * Native system cursor remains 100% visible and untouched.
 */
export function CursorAura() {
  const ringRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='tab'], [role='button']");
      targetScale = interactive ? 1.85 : 1;
    };

    const tick = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;
      scale += (targetScale - scale) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0) scale(${scale})`;
        ringRef.current.style.opacity = mouseX > -50 ? "1" : "0";
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] hidden h-9 w-9 rounded-full border border-accent-bright/40 opacity-0 mix-blend-screen transition-opacity duration-200 md:block"
      style={{
        boxShadow: "0 0 24px rgba(47,123,255,0.22), inset 0 0 12px rgba(139,123,255,0.18)",
        willChange: "transform",
      }}
    />
  );
}
