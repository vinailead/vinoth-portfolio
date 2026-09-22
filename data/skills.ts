export interface SkillGroup {
  category: string;
  items: string[];
}

// Sourced from what's actually evidenced in data/projects.ts and
// data/experience.ts — no tool or competency listed here without a
// project or role bullet backing it up.
export const SKILLS: SkillGroup[] = [
  {
    category: "AI & Agentic Systems",
    items: [
      "Multi-agent pipelines (LangGraph)",
      "Agentic AI roadmapping",
      "Gemini & Groq",
      "Human-in-the-loop GenAI evaluation",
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
    category: "Leadership & Strategy",
    items: [
      "AI platform strategy",
      "Transformation roadmapping",
      "Team leadership & mentoring",
      "Executive stakeholder delivery",
    ],
  },
  {
    category: "Product & Build",
    items: [
      "Production AI pipelines",
      "Android app development",
      "CX automation platforms",
    ],
  },
];
