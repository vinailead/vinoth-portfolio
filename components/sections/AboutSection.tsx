"use client";

import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading icon="person" className="mb-5">
        About
      </SectionHeading>
      <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
        I&apos;m Vinoth Nataraj, an AI consultant, architect, and
        builder based in Chennai, India, working with clients remotely across
        time zones. Over 13 years in analytics and AI leadership — including
        owning AI platform strategy for customer care at Verizon, where I built
        a $400M transformation roadmap across 40 agentic AI use cases and
        delivered $27M in annual savings — I learned that successful AI
        programs start with disciplined workflow assessment, not hype. Today I
        help clients identify where AI actually adds measurable value, apply
        reusable frontier LLM and open-source engineering frameworks, and ship
        production systems their teams can trust and own.
      </p>
    </section>
  );
}
