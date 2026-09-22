"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";

export function SectionHeading({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-10 flex items-center gap-3"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/18 text-primary">
        <Icon name={icon} size={20} />
      </span>
      <h2 className="font-display text-2xl font-semibold text-foreground">{children}</h2>
    </motion.div>
  );
}
