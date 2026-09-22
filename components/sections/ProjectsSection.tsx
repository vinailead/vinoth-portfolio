"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { filterProjectsByStatus } from "@/lib/projects";
import { PROJECTS } from "@/data/projects";
import type { ProjectStatus } from "@/data/projects";

const TABS: Array<ProjectStatus | "All"> = ["All", "Live", "In Progress", "Prototype", "Archived"];

export function ProjectsSection() {
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const visible = filterProjectsByStatus(PROJECTS, status);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeading icon="account_tree">Projects</SectionHeading>
      <Tabs value={status} onValueChange={(value) => setStatus(value as ProjectStatus | "All")}>
        <TabsList>
          {TABS.map((tab) => (
            <TabsTrigger key={tab} value={tab}>
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
