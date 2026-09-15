import { Timeline } from "@/components/Timeline";
import { TIMELINE } from "@/data/timeline";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-6 text-2xl font-semibold text-on-background">About</h2>
      <p className="mb-12 max-w-2xl text-base text-on-surface-variant">
        I&apos;m an AI and analytics leader based in Chennai, India, with 13 years
        spent turning messy operational data into AI systems that measurably
        move a P&amp;L. At Verizon, I owned AI platform strategy for customer
        care — I built a $400M transformation roadmap across 40 agentic AI use
        cases, and shipped programs that saved $27M a year and cut 2.7 million
        calls to live agents. Since January 2026, I&apos;ve kept building: six AI
        systems live or in progress, spanning telecom call intelligence,
        customer experience, lead intelligence, news, and personal finance.
        I&apos;m looking for a Senior Manager role in Analytics, AI Strategy, CX
        Automation, or Platform Strategy — somewhere that wants both the
        strategy and the hands that build it.
      </p>
      <Timeline events={TIMELINE} />
    </section>
  );
}
