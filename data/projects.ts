export type ProjectStatus = "Live" | "In Progress" | "Prototype" | "Archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  startedAt: string; // ISO date
  url?: string;
  tech: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "telecom-call-intelligence",
    name: "Telecom Call Intelligence",
    description:
      "A production-grade, multi-agent LangGraph pipeline that extracts 70+ structured fields from real telecom call transcripts, scores extraction quality against a 100-point QA model, and synthesizes board-level cost and AI-resolvability recommendations.",
    status: "Live",
    startedAt: "2026-05-17",
    tech: ["LangGraph", "Multi-Agent", "QA Scoring"],
  },
  {
    id: "clearspend",
    name: "Clearspend",
    description:
      "A personal-finance Android app: parses SMS bank alerts automatically and uses Gemini to read receipt photos, so a monthly budget builds itself instead of being manually logged.",
    status: "Prototype",
    startedAt: "2026-06-10",
    tech: ["Android", "Gemini", "SMS Parsing"],
  },
  {
    id: "pulseguard-ai",
    name: "PulseGuard AI",
    description:
      "A human-copilot platform for telecom customer experience — surfaces at-risk conversations to agents in real time instead of replacing them.",
    status: "In Progress",
    startedAt: "2026-06-14",
    tech: ["Human-Copilot", "Real-Time", "CX"],
  },
  {
    id: "signalharvest-ai",
    name: "SignalHarvest AI",
    description:
      "A five-agent pipeline (Sentinel, Classifier, Scorer, Curator, Publisher) that turns public lead signals, including CFPB complaint data, into a ranked, curated intelligence feed.",
    status: "Live",
    startedAt: "2026-08-25",
    tech: ["Multi-Agent", "CFPB Data", "Lead Intelligence"],
  },
  {
    id: "shanti-news",
    name: "Shanti News",
    description:
      "A low-anxiety, zero-clickbait Indian news app: every headline is attributed to a named verified publisher, sensitive stories are opt-in blurred, and a daily edition guarantees editorial balance.",
    status: "Live",
    startedAt: "2026-09-08",
    tech: ["News", "Editorial AI", "India"],
  },
  {
    id: "rag-portfolio",
    name: "RAG Portfolio",
    description:
      "Five production-grade retrieval-augmented-generation applications — HR policy Q&A, contract review, marketing content, technical docs search, and an IT helpdesk agent — built on Groq, Qdrant, Milvus, and Weaviate.",
    status: "Live",
    startedAt: "2026-09-07",
    url: "https://rag-portfolio-web.vercel.app",
    tech: ["Groq", "Qdrant", "Milvus", "Weaviate"],
  },
];
