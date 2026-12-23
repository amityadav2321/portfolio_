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

      {/* Live continuous 158m Infinite Architecture 3D world */}
      <SceneStageLoader />

      <NavRail />

      {/* Unobstructed editorial HUD sections gliding over the living chambers */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}
