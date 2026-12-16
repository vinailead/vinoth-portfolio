"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { DEGREES, CERTIFICATIONS } from "@/data/education";

export function EducationSection() {
  return (
    <section id="education" className="border-b border-border/70 py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading icon="school" className="mb-8">
        Education &amp; Certifications
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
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
          className="flex flex-col justify-center rounded-2xl border border-border bg-card p-6 lg:col-span-5"
        >
          <div className="mb-4 flex items-center gap-2">
            <Icon name="workspace_premium" size={18} className="text-primary/80" />
            <h3 className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Certifications
            </h3>
          </div>
          <ul className="flex flex-col gap-3">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert} className="flex items-baseline gap-2.5 text-sm font-medium text-foreground">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-primary" />
                {cert}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
