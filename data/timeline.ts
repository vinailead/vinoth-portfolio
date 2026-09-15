export interface TimelineEvent {
  date: string; // ISO date
  title: string;
  description: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    date: "2026-01-01",
    title: "Started building independently",
    description: "After three and a half years leading AI & CX Automation at Verizon, began building production AI systems solo.",
  },
  {
    date: "2026-05-17",
    title: "Started Telecom Call Intelligence",
    description: "A LangGraph multi-agent pipeline for call-center cost intelligence.",
  },
  {
    date: "2026-06-10",
    title: "Built Clearspend",
    description: "A personal-finance Android app with SMS bank parsing and Gemini-powered receipt scanning.",
  },
  {
    date: "2026-06-11",
    title: "Shipped Telecom Call Intelligence v4.1.1",
    description: "364 tests passing, a 100-call production run, and an executive-ready deck.",
  },
  {
    date: "2026-06-14",
    title: "Started PulseGuard AI",
    description: "A human-copilot platform for telecom customer experience.",
  },
  {
    date: "2026-08-25",
    title: "Built SignalHarvest AI",
    description: "A five-agent lead-intelligence pipeline, including a CFPB complaint-data tool.",
  },
  {
    date: "2026-09-07",
    title: "Started consolidating RAG Portfolio",
    description: "Five deployed retrieval-augmented-generation applications, unified into one platform.",
  },
  {
    date: "2026-09-08",
    title: "Built Shanti News",
    description: "A low-anxiety, zero-clickbait Indian news app.",
  },
  {
    date: "2026-09-10",
    title: "Merged PulseGuard AI's Phase 0 pivot",
    description: "Production merge to master after a full redesign of the platform's core approach.",
  },
];
