import type { TimelineEvent } from "@/data/timeline";

export function Timeline({ events }: { events: TimelineEvent[] }) {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <ol className="flex flex-col gap-8 border-l border-outline-variant pl-6">
      {sorted.map((event) => (
        <li key={event.date + event.title} className="relative">
          <span
            aria-hidden
            className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary"
          />
          <time className="font-mono text-xs text-on-surface-variant" dateTime={event.date}>
            {new Date(event.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          </time>
          <h3 className="mt-1 text-base font-semibold text-on-background">{event.title}</h3>
          <p className="text-sm text-on-surface-variant">{event.description}</p>
        </li>
      ))}
    </ol>
  );
}
