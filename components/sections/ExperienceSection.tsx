"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { EXPERIENCE_STATS, EXPERIENCE_ROLES } from "@/data/experience";

const STAT_ICONS = ["attach_money", "phone_disabled", "map", "schedule", "group"];

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeading icon="work">Experience &amp; Impact</SectionHeading>

      <dl className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {EXPERIENCE_STATS.map((stat, i) => {
          const iconName = STAT_ICONS[i];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4"
            >
              {iconName && <Icon name={iconName} size={18} className="text-primary/70" />}
              <dt className="font-display text-2xl font-semibold text-foreground">
                {stat.value}
              </dt>
              <dd className="text-xs text-muted-foreground">{stat.label}</dd>
            </motion.div>
          );
        })}
      </dl>

      <div className="flex flex-col gap-6">
        {EXPERIENCE_ROLES.map((role, i) => (
          <motion.div
            key={role.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary font-display text-sm font-semibold text-primary-foreground">
                  {role.company.charAt(0)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {role.company}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground">{role.title}</p>
                </div>
              </div>
              <span className="font-mono text-sm text-muted-foreground">{role.dates}</span>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
