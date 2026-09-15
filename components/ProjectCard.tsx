import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { StatusChip } from "./StatusChip";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col justify-between border-outline-variant bg-surface">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-on-surface">{project.name}</h3>
        <StatusChip status={project.status} />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-on-surface-variant">{project.description}</p>
      </CardContent>
      {project.url && (
        <CardFooter>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-primary underline underline-offset-4"
          >
            View live →
          </a>
        </CardFooter>
      )}
    </Card>
  );
}
