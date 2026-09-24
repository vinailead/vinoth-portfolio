"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { DEGREES, CERTIFICATIONS } from "@/data/education";

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeading icon="school">Education</SectionHeading>

      <div className="mb-8 flex flex-col gap-4">
        {DEGREES.map((entry, i) => (
          <motion.div
            key={entry.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/18 text-primary">
                <Icon name="school" size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {entry.degree}
                </h3>
                <p className="text-sm text-muted-foreground">{entry.institution}</p>
              </div>
            </div>
            <span className="font-mono text-sm text-muted-foreground">{entry.dates}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="rounded-2xl border border-border bg-card p-6"
      >
        <div className="mb-4 flex items-center gap-2">
          <Icon name="workspace_premium" size={18} className="text-primary/70" />
          <h3 className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Certifications
          </h3>
        </div>
        <ul className="flex flex-col gap-2.5">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert} className="flex items-baseline gap-2.5 text-base text-foreground">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-primary" />
              {cert}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
