"use client";

import { Icon } from "@/components/ui/icon";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Nav } from "@/components/nav/Nav";
import { NAV_ITEMS } from "@/components/nav/nav-items";
import { useActiveSection } from "@/lib/use-active-section";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Home() {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <>
      <Nav activeId={activeId} />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <SkillsSection />
      </main>
      <footer id="contact" className="relative overflow-hidden border-t border-border">
        <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-4 py-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/18 text-primary">
              <Icon name="mail" size={22} />
            </span>
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Let&apos;s talk.
            </h2>
          </div>
          <p className="mb-8 max-w-xl text-muted-foreground">
            Open to Senior Manager roles in Analytics, AI Strategy, CX Automation, or
            Platform Strategy.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:vinoth.n@outlook.com"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <Icon name="mail" size={18} />
              vinoth.n@outlook.com
            </a>
            <a
              href="https://www.linkedin.com/in/vinothnataraj"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <BrandIcon name="linkedin" size={18} />
              linkedin.com/in/vinothnataraj
            </a>
            <a
              href="https://github.com/vindon"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <BrandIcon name="github" size={18} />
              github.com/vindon
            </a>
            <a
              href="https://x.com/vinailead"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <BrandIcon name="x" size={18} />
              x.com/vinailead
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
