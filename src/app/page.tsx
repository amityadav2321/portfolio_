import { IntroCurtain } from "@/components/intro/IntroCurtain";
import { NavRail } from "@/components/layout/NavRail";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { EngineeringMindset } from "@/components/sections/EngineeringMindset";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Repositories } from "@/components/sections/Repositories";
import { Skills } from "@/components/sections/Skills";
import { SceneStageLoader } from "@/scene/SceneStageLoader";

export default function HomePage() {
  return (
    <div className="relative bg-obsidian">
      <IntroCurtain />

      {/* Continuous midnight-navy + electric-blue + violet 3D architectural universe */}
      <SceneStageLoader />

      <NavRail />

      <div className="relative z-10">
        <Hero />
        <About />
        <EngineeringMindset />
        <Experience />
        <Skills />
        <Projects />
        <Repositories />
        <Achievements />
        <Contact />
      </div>
    </div>
  );
}
