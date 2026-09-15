import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/data/projects";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Live: "bg-primary-container text-on-primary-container",
  "In Progress": "bg-secondary-container text-on-secondary-container",
  Prototype: "bg-surface-variant text-on-surface-variant",
  Archived: "bg-surface-variant text-on-surface-variant opacity-60",
};

export function StatusChip({ status }: { status: ProjectStatus }) {
  return (
    <Badge className={STATUS_STYLES[status]} data-testid="status-chip">
      {status}
    </Badge>
  );
}
