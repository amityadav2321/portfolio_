"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";
import { scrollStore } from "@/lib/scrollStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();

    const updateProgressFromNative = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollStore.progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollStore.velocity = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      scrollStore.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      scrollStore.pointerY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (reducedMotion || isCoarsePointer) {
      updateProgressFromNative();
      window.addEventListener("scroll", updateProgressFromNative, { passive: true });
      return () => {
        window.removeEventListener("scroll", updateProgressFromNative);
        window.removeEventListener("pointermove", handlePointerMove);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const onLenisScroll = (instance: Lenis) => {
      scrollStore.progress = instance.progress;
      scrollStore.velocity = instance.velocity;
      ScrollTrigger.update();
    };

    lenis.on("scroll", onLenisScroll);

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTicker);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
