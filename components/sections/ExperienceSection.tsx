"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { ACCENT_STYLES } from "@/lib/accent-styles";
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
              {iconName && <Icon name={iconName} size={20} className="text-primary/70" />}
              <dt className="font-display text-2xl font-semibold text-foreground">
                {stat.value}
              </dt>
              <dd className="text-xs text-muted-foreground">{stat.label}</dd>
            </motion.div>
          );
        })}
      </dl>

      <div className="flex flex-col gap-6">
        {EXPERIENCE_ROLES.map((role, i) => {
          const style = ACCENT_STYLES[i % ACCENT_STYLES.length];
          return (
            <motion.div
              key={role.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className={`flex flex-wrap items-center justify-between gap-2 px-6 py-5 ${style.band}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background/90 p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element -- tiny local logo asset, not worth next/image's optimization pipeline */}
                    <img
                      src={role.logo}
                      alt={`${role.company} logo`}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <h3 className={`font-display text-lg font-semibold ${style.bandText}`}>
                      {role.company}
                    </h3>
                    <p className={`text-sm font-medium ${style.bandText}`}>{role.title}</p>
                  </div>
                </div>
                <span className={`font-mono text-sm ${style.bandText}`}>{role.dates}</span>
              </div>
              <ul className="list-disc space-y-2 p-6 pl-11 text-sm text-muted-foreground">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
