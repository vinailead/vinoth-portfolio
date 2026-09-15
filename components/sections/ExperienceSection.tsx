import { EXPERIENCE_STATS, EXPERIENCE_ROLES } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-8 text-2xl font-semibold text-on-background">Experience &amp; Impact</h2>

      <dl className="mb-12 grid grid-cols-2 gap-6 sm:grid-cols-5">
        {EXPERIENCE_STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1">
            <dt className="font-mono text-2xl font-semibold text-primary">{stat.value}</dt>
            <dd className="text-xs text-on-surface-variant">{stat.label}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-10">
        {EXPERIENCE_ROLES.map((role) => (
          <div key={role.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-on-background">{role.company}</h3>
              <span className="font-mono text-sm text-on-surface-variant">{role.dates}</span>
            </div>
            <p className="mb-3 text-sm font-medium text-on-surface-variant">{role.title}</p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-on-surface-variant">
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
