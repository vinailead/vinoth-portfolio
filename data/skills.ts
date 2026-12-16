export interface SkillGroup {
  category: string;
  items: string[];
}

// Sourced from what's actually evidenced in data/projects.ts,
// data/experience.ts, and consulting engagements.
export const SKILLS: SkillGroup[] = [
  {
    category: "AI & Agentic Systems",
    items: [
      "Multi-agent pipelines (LangGraph)",
      "Agentic AI roadmapping",
      "Frontier LLMs & open-weight inference",
      "Human-in-the-loop GenAI evaluation",
      "Prompt, workflow & model tiering",
    ],
  },
  {
    category: "Analytics & Data",
    items: [
      "Retrieval-augmented generation (Qdrant, Milvus, Weaviate)",
      "Risk & portfolio analytics",
      "Cohort & vintage analysis",
      "Google Analytics measurement",
    ],
  },
  {
    category: "Advisory & Architecture",
    items: [
      "Workflow & AI readiness audits",
      "AI platform & governance strategy",
      "Reusable frontier & open-source AI frameworks",
      "Executive ROI & use-case prioritization",
    ],
  },
  {
    category: "Product & Build",
    items: [
      "Production AI pipelines",
      "QA scoring & eval harnesses",
      "CX automation & human copilots",
      "Android app development",
    ],
  },
];
