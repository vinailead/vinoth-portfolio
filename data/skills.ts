export interface SkillGroup {
  category: string;
  items: string[];
}

// Sourced from what's actually evidenced in data/projects.ts,
// data/experience.ts, and consulting engagements.
export const SKILLS: SkillGroup[] = [
  {
    category: "Context & Harness Engineering",
    items: [
      "Durable StateGraphs, checkpoints & interrupt() HITL",
      "Context engineering & progressive disclosure",
      "Spec-driven delivery (spec.md / plan.md) & agentic workflows",
      "Frontier LLMs & open-weight model routing",
      "Producer/Checker eval harnesses & shadow-mode trials",
    ],
  },
  {
    category: "Active Metadata, MCP & Data",
    items: [
      "Active metadata, lineage-aware context layers & RAG",
      "Risk-tiered MCP contracts & NHI runtime policies",
      "Risk, portfolio & unit-economics analytics",
      "Super-step observability & OpenTelemetry tracing",
    ],
  },
  {
    category: "Advisory & Architecture",
    items: [
      "Workflow determinism & AI readiness audits",
      "ADLC governance & security-by-design strategy",
      "Reusable frontier & open-weight AI frameworks",
      "Tokenomics modeling & executive ROI prioritization",
    ],
  },
  {
    category: "Product & Build",
    items: [
      "Production agentic pipelines & bounded ops tools",
      "Automated QA rubric scoring & calibration loops",
      "Read-only shadow copilots & operator review UIs",
      "Full-stack web & Android engineering",
    ],
  },
];
