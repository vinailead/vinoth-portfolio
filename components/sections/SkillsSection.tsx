"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { SKILLS } from "@/data/skills";

const CATEGORY_ICONS = ["smart_toy", "bar_chart", "explore", "build"];

// Cycles the theme's 3 accent roles across the 4 categories so each one
// reads as its own segment instead of a uniform gray grid.
const CATEGORY_STYLES = [
  { border: "border-t-primary", chip: "bg-primary/18 text-primary", tag: "border-primary/40 bg-primary/10 text-foreground" },
  { border: "border-t-secondary-raw", chip: "bg-secondary-raw/18 text-secondary-raw", tag: "border-secondary-raw/40 bg-secondary-raw/10 text-foreground" },
  { border: "border-t-tertiary", chip: "bg-tertiary/18 text-tertiary", tag: "border-tertiary/40 bg-tertiary/10 text-foreground" },
  { border: "border-t-primary", chip: "bg-primary/18 text-primary", tag: "border-primary/40 bg-primary/10 text-foreground" },
];

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeading icon="layers">Skills</SectionHeading>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILLS.map((group, i) => {
          const iconName = CATEGORY_ICONS[i];
          const style = CATEGORY_STYLES[i];
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`rounded-2xl border border-t-2 border-border bg-card p-6 ${style.border}`}
            >
              <div className="mb-4 flex items-center gap-2.5">
                {iconName && (
                  <span className={`flex h-7 w-7 items-center justify-center rounded-md ${style.chip}`}>
                    <Icon name={iconName} size={16} />
                  </span>
                )}
                <h3 className="text-sm font-semibold text-foreground">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-md border px-2.5 py-1 text-sm ${style.tag}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
