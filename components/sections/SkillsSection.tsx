"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import { ACCENT_STYLES } from "@/lib/accent-styles";
import { SKILLS } from "@/data/skills";

const CATEGORY_ICONS = ["smart_toy", "bar_chart", "explore", "build"];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border/70 py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading icon="layers" className="mb-8">
        Technical &amp; Advisory Capabilities
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILLS.map((group, i) => {
          const iconName = CATEGORY_ICONS[i];
          const style = ACCENT_STYLES[i % ACCENT_STYLES.length];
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
                    <Icon name={iconName} size={18} />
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
      </div>
    </section>
  );
}
