"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const FOCUS_TAGS = ["AI Strategy", "CX Automation", "Platform Strategy"];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="animate-hero-glow pointer-events-none absolute -top-24 right-[max(0px,calc(50%-28rem))] h-72 w-72 rounded-full bg-primary/12 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-hero-glow-slow pointer-events-none absolute -bottom-24 left-[max(0px,calc(50%-30rem))] h-64 w-64 rounded-full bg-primary/8 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-8 md:flex-row md:items-center md:gap-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex shrink-0 flex-col items-center gap-3"
        >
          <div className="relative">
            <div className="rounded-full bg-gradient-to-br from-primary via-primary/40 to-primary p-[3px] shadow-lg">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-background md:h-36 md:w-36">
                <span className="font-display text-2xl font-semibold text-foreground md:text-3xl">
                  VN
                </span>
              </div>
            </div>
            <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
              <Icon name="verified" size={18} />
            </span>
          </div>
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Vinoth Nataraj
            <br />
            Chennai, India
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col gap-5"
        >
          <h1 className="text-balance font-display text-4xl leading-tight font-semibold text-foreground sm:text-5xl">
            AI &amp; Analytics leader who ships.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            13 years leading enterprise AI and CX transformation — including a $400M
            roadmap and $27M in annual savings at Verizon. Since January 2026, I&apos;ve
            been building: six AI systems live or in progress.
          </p>
          <div className="flex flex-wrap gap-2">
            {FOCUS_TAGS.map((tag) => (
              <Badge key={tag} variant="outline" className="font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
