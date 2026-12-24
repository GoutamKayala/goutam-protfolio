import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile.ts';
import { PROJECTS } from '../data/projects.js';
import { Navbar } from '../components/Navbar.tsx';
import { WorldScene } from '../three/WorldScene.tsx';
import { HeroSection } from '../sections/HeroSection.tsx';
import { AboutSection } from '../sections/AboutSection.tsx';
import { SkillsSection } from '../sections/SkillsSection.tsx';
import { ProjectsSection } from '../sections/ProjectsSection.tsx';
import { ExperienceSection } from '../sections/ExperienceSection.tsx';
import { ContactSection } from '../sections/ContactSection.tsx';

export function PortfolioPage() {
  const [mountWorld, setMountWorld] = useState(false);

  // Let the hero typography, portrait, and navigation paint on the very first frame before booting WebGL
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMountWorld(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div data-ready="true" className="relative min-h-screen bg-transparent text-[#0F172A]">
      {mountWorld && <WorldScene />}

      <Navbar name={PROFILE.name} />
      <main className="relative z-10 studio-perspective">
        <HeroSection profile={PROFILE} projects={PROJECTS} />
        <AboutSection profile={PROFILE} />
        <SkillsSection skills={PROFILE.skills} />
        <ProjectsSection projects={PROJECTS} />
        <ExperienceSection timeline={PROFILE.timeline} />
        <ContactSection profile={PROFILE} projects={PROJECTS} />
      </main>
    </div>
  );
}
