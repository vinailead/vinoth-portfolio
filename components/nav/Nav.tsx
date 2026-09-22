"use client";

import { motion } from "motion/react";
import { NAV_ITEMS } from "./nav-items";

export function Nav({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <a
          href="#hero"
          className="font-display text-sm font-semibold tracking-widest text-foreground"
          aria-label="Vinoth Nataraj — back to top"
        >
          VN
        </a>
        <ul className="flex items-center gap-1.5 overflow-x-auto">
          {NAV_ITEMS.filter((item) => item.id !== "hero").map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative block rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                    isActive
                      ? "border-transparent text-foreground"
                      : "border-transparent text-muted-foreground hover:border-border hover:bg-card hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-primary/45 bg-primary/18"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
