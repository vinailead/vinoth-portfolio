import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-24">
      <p className="font-mono text-sm uppercase tracking-widest text-primary">
        Vinoth Nataraj — Chennai, India
      </p>
      <h1 className="text-balance text-4xl font-semibold text-on-background sm:text-5xl">
        AI &amp; Analytics leader who ships.
      </h1>
      <p className="max-w-2xl text-lg text-on-surface-variant">
        13 years leading enterprise AI and CX transformation — including a $400M
        roadmap and $27M in annual savings at Verizon. Since January 2026, I&apos;ve
        been building: six AI systems live or in progress.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href="#projects">View projects</a>
        </Button>
        <Button asChild variant="outline">
          <a href="#contact">Get in touch</a>
        </Button>
      </div>
    </section>
  );
}
