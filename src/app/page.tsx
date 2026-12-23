import { IntroCurtain } from "@/components/intro/IntroCurtain";
import { NavRail } from "@/components/layout/NavRail";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { SceneStageLoader } from "@/scene/SceneStageLoader";

export default function HomePage() {
  return (
    <div className="relative bg-obsidian">
      <IntroCurtain />

      {/* Live procedural 3D System Core stage (with automatic SVG/CSS fallback) */}
      <SceneStageLoader />

      {/* Subtle architectural coordinate grid layered softly over the background */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-architectural-grid opacity-30"
        aria-hidden="true"
      />

      <NavRail />

      <div className="relative z-10">
        {/* 00 — HERO */}
        <Hero />

        {/* 01 — ABOUT */}
        <About />

        {/* 02 — EXPERIENCE */}
        <Experience />

        {/* 03 — SKILLS */}
        <Skills />

        {/* 04 — PROJECTS */}
        <Projects />

        {/* 05 — CONTACT */}
        <Contact />
      </div>
    </div>
  );
}
