import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { StatusChip } from "./StatusChip";
import { ACCENT_STYLES } from "@/lib/accent-styles";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const style = ACCENT_STYLES[project.accent];

  return (
    <Card className="group flex flex-col justify-between gap-0 overflow-hidden border-border bg-card p-0 transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <div className={`flex h-28 shrink-0 items-center justify-center ${style.band}`}>
        <Icon name={project.icon} size={36} className={style.bandText} />
      </div>
      <div className="flex flex-1 flex-col justify-between bg-background">
        <div className="flex flex-col gap-3 p-6">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-foreground">{project.name}</h3>
            <StatusChip status={project.status} />
          </div>
          <p className="text-sm text-muted-foreground">{project.description}</p>
          {project.tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
        {project.url && (
          <div className="border-t border-border bg-muted/40 px-6 py-3">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 group-hover:underline"
            >
              View live
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}
