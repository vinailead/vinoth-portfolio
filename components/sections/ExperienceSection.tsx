"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { ACCENT_STYLES } from "@/lib/accent-styles";
import { EXPERIENCE_STATS, EXPERIENCE_ROLES } from "@/data/experience";

const STAT_ICONS = ["attach_money", "phone_disabled", "map", "schedule", "group"];

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border/70 py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <SectionHeading icon="work" className="mb-1">
            Enterprise Track Record
          </SectionHeading>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Over 13 years leading AI and analytics programs at enterprise scale
            — accountable for real P&amp;L savings, deflection targets, and
            human-in-the-loop quality gates.
          </p>
        </div>

        <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {EXPERIENCE_STATS.map((stat, i) => {
            const iconName = STAT_ICONS[i];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="plum-card flex flex-col gap-1.5 rounded-xl border border-border p-3.5"
              >
                {iconName && (
                  <Icon name={iconName} size={18} className="text-primary/80" />
                )}
                <dt className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  {stat.value}
                </dt>
                <dd className="text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </dd>
              </motion.div>
            );
          })}
        </dl>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EXPERIENCE_ROLES.map((role, i) => {
            const style = ACCENT_STYLES[i % ACCENT_STYLES.length];
            return (
              <motion.div
                key={role.company}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="plum-card flex flex-col overflow-hidden rounded-2xl border border-border transition-shadow hover:shadow-md"
              >
                <div
                  className={`plum-banner-dots flex flex-col gap-2 px-5 py-4 ${style.band}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-background/90 p-1">
                        {/* eslint-disable-next-line @next/next/no-img-element -- tiny local logo asset, not worth next/image's optimization pipeline */}
                        <img
                          src={role.logo}
                          alt={`${role.company} logo`}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <h3 className={`font-display text-base font-bold ${style.bandText}`}>
                        {role.company}
                      </h3>
                    </div>
                    <span className={`shrink-0 font-mono text-xs ${style.bandText}`}>
                      {role.dates}
                    </span>
                  </div>
                  <p className={`text-xs font-medium ${style.bandText}`}>
                    {role.title}
                  </p>
                </div>

                <ul className="list-disc space-y-1.5 p-5 pl-9 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
