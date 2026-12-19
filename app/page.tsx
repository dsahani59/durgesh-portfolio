"use client";

import { useEffect, useState } from "react";
import { Navbar, type NavItem } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";

const navItems: NavItem[] = [
  { id: "section-1", label: "Home" },
  { id: "section-2", label: "Education" },
  { id: "section-3", label: "Experience" },
  { id: "section-4", label: "Skills" },
  { id: "section-5", label: "Projects" },
];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("section-1");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-background text-secondary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar items={navItems} activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
      </main>

      <Footer />
    </div>
  );
}
