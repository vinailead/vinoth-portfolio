export interface ImpactStat {
  value: string;
  label: string;
}

export const EXPERIENCE_STATS: ImpactStat[] = [
  { value: "$27M", label: "Annual cost-to-serve savings delivered at Verizon" },
  { value: "2.7M", label: "Annual call deflections to live agents" },
  { value: "$400M", label: "Agentic AI transformation roadmap, 40 use cases" },
  { value: "$5B+", label: "Managed receivables portfolio risk & analytics" },
  { value: "13+", label: "Years leading enterprise analytics and AI" },
];

export interface ExperienceRole {
  company: string;
  title: string;
  dates: string;
  bullets: string[];
  logo: string;
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    company: "Verizon",
    title: "Senior Manager, Product Dev/Mgmt — AI and CX Automation",
    dates: "Aug 2022 – Dec 2025",
    logo: "/logos/verizon.png",
    bullets: [
      "Owned AI platform strategy and roadmap for customer care, sequencing AI-led CX personalization to reduce care volume and scale self-serve channels.",
      "Built a $400M agentic AI transformation roadmap across 40 prioritized use cases, ranked by feasibility and business impact.",
      "Delivered $27M in annual cost-to-serve savings and 2.7M annual call deflections, improving FCR, AHT, CSAT, NPS, and CES.",
      "Established human-in-the-loop evaluation cycles validating GenAI outputs for factual accuracy and policy adherence.",
      "Led and mentored a team of 10 senior consultants across analytical POCs and AI delivery.",
    ],
  },
  {
    company: "CClyticX Services (client: Atlanticus Holdings)",
    title: "Team Leader → Manager, Analytics",
    dates: "Jun 2012 – Aug 2022",
    logo: "/logos/cclyticx.svg",
    bullets: [
      "Led risk and portfolio analytics for a $5B+ managed receivables portfolio across B2C and B2B credit programs.",
      "Built cohort and vintage risk analyses guiding strategic product offerings; tracked delinquency, charge-off, and recovery KPIs.",
      "Owned the Google Analytics measurement framework across digital properties, including two production website redesigns.",
    ],
  },
];
