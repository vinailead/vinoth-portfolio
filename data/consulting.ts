export interface EngagementTrack {
  id: string;
  phase: string;
  title: string;
  duration: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  icon: string;
  accent: 0 | 1 | 2;
}

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: "assessment",
    phase: "01 / Audit",
    title: "Workflow & AI Value Assessment",
    duration: "2–3 weeks",
    bestFor: "Teams with manual bottlenecks who want ROI clarity before spending on build.",
    summary:
      "I shadow your operators, trace where time and errors actually accumulate, and separate workflows that need plain software from the ones where AI moves unit economics.",
    deliverables: [
      "End-to-end workflow map with latency, error, and cost baselines",
      "Prioritized use-case register scored on feasibility, data readiness, and payback",
      "Explicit 'do not use AI here' list to prevent wasted pilot spend",
      "90-day sequencing plan ready for executive sign-off",
    ],
    icon: "troubleshoot",
    accent: 0,
  },
  {
    id: "architecture",
    phase: "02 / Design",
    title: "Architecture & Solution Selection",
    duration: "2–4 weeks",
    bestFor: "Teams choosing between prompting, RAG, workflows, agents, or SaaS vendors.",
    summary:
      "I design the simplest architecture that meets your accuracy and latency targets, select model tiers without vendor lock-in, and establish the evaluation harness before code scales.",
    deliverables: [
      "Reference architecture (retrieval, orchestration, model routing, and fallbacks)",
      "Build-vs-buy trade-off memo with projected token and infra unit costs",
      "Security, privacy, and human-in-the-loop guardrail specification",
      "Golden dataset and automated eval rubric for pre-launch sign-off",
    ],
    icon: "architecture",
    accent: 1,
  },
  {
    id: "build",
    phase: "03 / Ship",
    title: "Hands-On Build & Production Handoff",
    duration: "4–8 weeks",
    bestFor: "Teams that want a working system in production, not a slide deck.",
    summary:
      "I build the production pipeline, wire human-in-the-loop review and QA scoring, validate in shadow mode against real traffic, and transfer ownership cleanly to your team.",
    deliverables: [
      "Production pipeline (LangGraph, RAG, or copilot UI) with observability",
      "Automated QA scoring and regression checks on every prompt or model change",
      "Shadow-mode accuracy report benchmarked against current human baseline",
      "Runbooks, architecture docs, and handover sessions for internal engineers",
    ],
    icon: "deployed_code",
    accent: 2,
  },
];

export interface FlowNode {
  label: string;
  role: "input" | "process" | "gate" | "output";
}

export interface SolutionPattern {
  id: string;
  scenario: string;
  shortLabel: string;
  recommendedPattern: string;
  complexity: "Low" | "Medium" | "High" | "Non-AI";
  summary: string;
  whyNotHeavier: string;
  standardsRef: string[];
  evalFocus: string;
  nodes: FlowNode[];
}

export const SOLUTION_PATTERNS: SolutionPattern[] = [
  {
    id: "support-triage",
    scenario: "High-volume customer support & ticket triage",
    shortLabel: "Support Triage",
    recommendedPattern: "Classifier + Deterministic Routing Workflow",
    complexity: "Low",
    summary:
      "Classify intent, sentiment, and account context with a fast, low-cost model, then route each case down a fixed, auditable path with strict escalation rules.",
    whyNotHeavier:
      "An open-ended autonomous agent adds latency and unpredictable tool calls to high-volume queues. Fixed routing handles predictable volume cheaply and hands edge cases to humans cleanly.",
    standardsRef: ["Routing Workflow", "Frontier + Open-Weight Tiering"],
    evalFocus: "Intent F1, false-deflection rate, and escalation recall on sensitive intents.",
    nodes: [
      { label: "Incoming Ticket", role: "input" },
      { label: "Fast Classifier", role: "process" },
      { label: "Policy & Risk Gate", role: "gate" },
      { label: "Self-Serve or Agent Queue", role: "output" },
    ],
  },
  {
    id: "knowledge-qa",
    scenario: "Internal policy, contract & SOP search",
    shortLabel: "Knowledge & RAG",
    recommendedPattern: "Hybrid RAG with Mandatory Citations",
    complexity: "Medium",
    summary:
      "Index versioned documents with metadata filters, combine dense and keyword retrieval with reranking, and require every generated claim to cite a retrieved source span.",
    whyNotHeavier:
      "Fine-tuning bakes stale policies into model weights and cannot prove where an answer came from. Grounded retrieval updates in minutes and stays auditable.",
    standardsRef: ["Enterprise Grounding", "Citation & Faithfulness Evals"],
    evalFocus: "Retrieval Recall@K, citation faithfulness, and abstention accuracy when docs lack the answer.",
    nodes: [
      { label: "User Query", role: "input" },
      { label: "Hybrid Search + Rerank", role: "process" },
      { label: "Citation Verifier", role: "gate" },
      { label: "Attributed Answer", role: "output" },
    ],
  },
  {
    id: "document-qa",
    scenario: "Call transcripts & multi-step compliance QA",
    shortLabel: "Transcript & Doc QA",
    recommendedPattern: "Orchestrator–Evaluator Graph Pipeline",
    complexity: "High",
    summary:
      "Break extraction, schema validation, and rubric scoring into explicit LangGraph stages so each step is narrow, testable, and independently debuggable.",
    whyNotHeavier:
      "Stuffing 70+ extraction fields and a 100-point QA rubric into a single prompt causes silent omissions. Staged graph execution isolates errors and makes score drifts visible.",
    standardsRef: ["Evaluator-Optimizer Graph", "Typed Structured Outputs"],
    evalFocus: "Field-level extraction precision, rubric inter-rater agreement with human QA leads.",
    nodes: [
      { label: "Transcript / Doc", role: "input" },
      { label: "Schema Extractor", role: "process" },
      { label: "100-Pt QA Scorer", role: "gate" },
      { label: "Board & Ops Report", role: "output" },
    ],
  },
  {
    id: "regulated-copilot",
    scenario: "Regulated or high-stakes customer decisions",
    shortLabel: "Human Copilot",
    recommendedPattern: "Human-in-the-Loop Real-Time Copilot",
    complexity: "Medium",
    summary:
      "Surface risk signals, policy snippets, and drafted next actions directly to the operator in real time while keeping the human as the final decision maker.",
    whyNotHeavier:
      "When a single wrong action triggers compliance exposure or customer churn, silent full automation costs more than it saves. Every operator edit also creates labeled eval data.",
    standardsRef: ["HITL Oversight Gate", "Defense-in-Depth Guardrails"],
    evalFocus: "Operator acceptance rate, handle-time reduction, and zero unapproved policy actions.",
    nodes: [
      { label: "Live Context", role: "input" },
      { label: "Risk & Action Draft", role: "process" },
      { label: "Human Approval", role: "gate" },
      { label: "Logged Action + Feedback", role: "output" },
    ],
  },
  {
    id: "rule-based-ops",
    scenario: "Structured data syncing & fixed-rule reporting",
    shortLabel: "Skip AI",
    recommendedPattern: "Deterministic Software (Do Not Use AI)",
    complexity: "Non-AI",
    summary:
      "When inputs are already structured and business rules are explicit, write deterministic SQL, Python, or API automation instead of introducing probabilistic model variance.",
    whyNotHeavier:
      "Calling an LLM for arithmetic, fixed reconciliation, or rigid ETL adds token spend, latency, and hallucination risk with zero upside. Good consulting saves you from bad AI projects.",
    standardsRef: ["Deterministic First", "Workload-to-Pattern Fit"],
    evalFocus: "Unit tests, schema contracts, and zero-variance execution.",
    nodes: [
      { label: "Structured Input", role: "input" },
      { label: "Typed Rules / SQL", role: "process" },
      { label: "Schema Assertion", role: "gate" },
      { label: "100% Repeatable Output", role: "output" },
    ],
  },
];

export interface IndustryStandard {
  id: string;
  provider: string;
  framework: string;
  tagline: string;
  principles: string[];
  inPractice: string;
  accent: 0 | 1 | 2;
}

export const INDUSTRY_STANDARDS: IndustryStandard[] = [
  {
    id: "workflows",
    provider: "Composable Workflows",
    framework: "Deterministic Orchestration & Tool Contracts",
    tagline:
      "Earn complexity. Start with explicit, testable pipelines before introducing autonomous agent loops.",
    principles: [
      "Prefer augmented LLMs and composable patterns (chaining, routing, parallelization, evaluator-optimizer) before giving any model unbounded autonomy.",
      "Design clean, portable tool interfaces with strict typed schemas and explicit error contracts that behave consistently across frontier APIs and open-weight models.",
      "Build inspectable state checkpoints and clear stopping conditions so engineers and operators can trace, pause, or override execution.",
    ],
    inPractice:
      "Every client system starts as a modular workflow graph with swappable model adapters. We only add agentic loops where the step count genuinely cannot be known up front.",
    accent: 0,
  },
  {
    id: "evals",
    provider: "Evals & Model Routing",
    framework: "Benchmark-Driven Frontier & Open-Weight Tiering",
    tagline:
      "Measure before you scale. Automated eval harnesses and tiered inference beat prompt guesswork.",
    principles: [
      "Build task-specific golden datasets, deterministic assertions, and rubric graders before tuning prompts, swapping weights, or scaling traffic.",
      "Route routine extraction, classification, and formatting to fast open-weight or small models, reserving frontier reasoning models for complex synthesis.",
      "Layer defenses across input validation, tool-risk tiers, and schema-enforced output checks instead of trusting a single system prompt.",
    ],
    inPractice:
      "I deliver a runnable eval harness alongside every build so your team can benchmark frontier vs. open-source models on accuracy, latency, and unit cost before launch.",
    accent: 1,
  },
  {
    id: "grounding",
    provider: "Grounding & Security",
    framework: "Enterprise Retrieval & Defense-in-Depth",
    tagline:
      "Anchor every output in verified enterprise data, least-privilege access, and measurable KPIs.",
    principles: [
      "Audit workflow bottlenecks, data quality, and access controls before writing inference code — stronger models rarely fix a broken upstream process.",
      "Ground generation in versioned knowledge stores using hybrid dense-plus-lexical retrieval, reranking, and mandatory source span citations.",
      "Apply defense-in-depth controls across both hosted and self-hosted stacks: permission-scoped retrieval, prompt-injection sanitization, and PII redaction.",
    ],
    inPractice:
      "During discovery, I map data boundaries, permissions, and retrieval quality up front so prototypes clear security review without architectural rewrites.",
    accent: 2,
  },
  {
    id: "governance",
    provider: "LLMOps & Oversight",
    framework: "Production Governance & Human Accountability",
    tagline:
      "Design for observability, reproducibility, and human-in-the-loop control from day one.",
    principles: [
      "Run AI workloads with versioned prompts, pinned model snapshots, environment separation, token budgets, and structured trace telemetry.",
      "Enforce reliability, fairness, privacy, and transparency gates before exposing model outputs to customers or regulated business processes.",
      "Define explicit confidence thresholds, deterministic fallbacks, and human review queues whenever policy boundaries or edge cases trigger.",
    ],
    inPractice:
      "High-stakes workflows ship with shadow-mode validation, auditable decision logs, and operator review queues modeled on enterprise production operations.",
    accent: 0,
  },
];

export interface ConsultingFaq {
  question: string;
  answer: string;
}

export const CONSULTING_FAQS: ConsultingFaq[] = [
  {
    question: "How do you decide whether a workflow actually needs AI?",
    answer:
      "I start by mapping the current process with the people who run it: volume, handle time, error cost, and where unstructured judgment actually happens. If a rule engine, SQL pipeline, or UI fix solves 90% of the pain, I will tell you to build that instead of paying for LLM tokens and maintenance.",
  },
  {
    question: "Should we use proprietary frontier APIs or self-hosted open-source models?",
    answer:
      "Usually a deliberate mix. Because the architecture and eval harness are model-agnostic, we benchmark frontier reasoning models against fast open-weight models on your actual data — balancing accuracy, data residency, latency, and unit cost without vendor lock-in.",
  },
  {
    question: "How do we know an AI system is accurate enough before customers see it?",
    answer:
      "We build a golden evaluation set from your real historical cases and run the system in shadow mode first. You see field-level accuracy, groundedness, latency, and cost per run compared against your current human baseline before anything goes live.",
  },
  {
    question: "Can you work alongside our internal engineering and ops teams?",
    answer:
      "Yes — that is the default. I work directly with operations leads to define the problem and evaluation rubric, and pair with your engineers so the architecture, codebase, and runbooks stay clean and maintainable after handoff.",
  },
];
