"use client";

import { NavRail } from "@/components/nav/NavRail";
import { BottomNav } from "@/components/nav/BottomNav";
import { NAV_ITEMS } from "@/components/nav/nav-items";
import { useActiveSection } from "@/lib/use-active-section";
import { Hero } from "@/components/sections/Hero";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Home() {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <>
      <NavRail activeId={activeId} />
      <BottomNav activeId={activeId} />
      <main className="md:pl-20">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      <footer id="contact" className="md:pl-20">
        <div className="mx-auto max-w-5xl px-4 py-16 pb-24 md:pb-16">
          <h2 className="mb-4 text-2xl font-semibold text-on-background">Contact</h2>
          <ul className="flex flex-col gap-2 text-on-surface-variant">
            <li>
              <a className="underline underline-offset-4" href="mailto:vinoth.n@outlook.com">
                vinoth.n@outlook.com
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4"
                href="https://www.linkedin.com/in/vinothnataraj"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/vinothnataraj
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4"
                href="https://github.com/vindon"
                target="_blank"
                rel="noreferrer"
              >
                github.com/vindon
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
