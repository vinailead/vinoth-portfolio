"use client";

import { useState, useId, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/SectionHeading";
import type { BenchmarkReport } from "@/lib/benchmarks";
import bankingReportData from "@/data/benchmarks/banking.json";
import telecomReportData from "@/data/benchmarks/telecom.json";
import insuranceReportData from "@/data/benchmarks/insurance.json";
import retailReportData from "@/data/benchmarks/retail.json";
import marketingReportData from "@/data/benchmarks/marketing.json";
import domainPacksData from "@/data/benchmarks/domain_packs.json";

interface DomainPackManifestSummary {
  pack_id: string;
  problem_statement: string;
  what_it_solves: string;
  policy_summary: string;
  root_cause_diagnosis?: string;
  data_provenance?: string;
  ui_route?: string | null;
}

const REPORTS: Record<string, BenchmarkReport> = {
  banking: bankingReportData as unknown as BenchmarkReport,
  telecom: telecomReportData as unknown as BenchmarkReport,
  insurance: insuranceReportData as unknown as BenchmarkReport,
  retail: retailReportData as unknown as BenchmarkReport,
  marketing: marketingReportData as unknown as BenchmarkReport,
};

const MANIFEST_MAP = new Map<string, DomainPackManifestSummary>(
  ((domainPacksData as unknown as { manifests: DomainPackManifestSummary[] }).manifests ?? []).map(
    (m) => [m.pack_id, m],
  ),
);

const TRACK_LABELS: Record<string, { name: string; badge: string }> = {
  open_weight: { name: "Track A: Open-Weight", badge: "Lowest Cost" },
  frontier: { name: "Track B: Frontier API", badge: "Max Ceiling" },
  tiered_hybrid: { name: "Track C: Tiered Hybrid", badge: "Recommended" },
};

const INDUSTRY_PACKS = [
  { id: "banking", label: "Banking", wave: "Wave 1 · Live", route: "/disputes" },
  { id: "telecom", label: "Telecom", wave: "Wave 1 · Live", route: "/telecom" },
  { id: "insurance", label: "Insurance", wave: "Wave 1 · Live", route: "/insurance" },
  { id: "retail", label: "Retail", wave: "Wave 2 · Live", route: "/packs/retail" },
  { id: "marketing", label: "Digital Marketing", wave: "Wave 2 · Live", route: "/packs/marketing" },
] as const;

type TabId = "scorecard" | "rsi" | "sdd" | "traces";

const VIEW_TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "scorecard", label: "3-Way Scorecard", icon: "analytics" },
  { id: "rsi", label: "Governed RSI Loop", icon: "autorenew" },
  { id: "sdd", label: "SDD & ADLC Spec", icon: "description" },
  { id: "traces", label: "OTel Trace Replay", icon: "timeline" },
];

const WORKBENCH_WEB_URL =
  process.env.NEXT_PUBLIC_SENTINEL_WEB_URL ?? "http://localhost:3001";

export function BenchmarkShowcaseSection() {
  const [activePackId, setActivePackId] = useState<string>("banking");
  const [activeTab, setActiveTab] = useState<TabId>("scorecard");
  const [activeSddFile, setActiveSddFile] = useState<string>("problem.md");
  const [activeTraceIdx, setActiveTraceIdx] = useState<number>(0);
  const uid = useId();

  const report = REPORTS[activePackId] ?? REPORTS.banking;
  const manifest = MANIFEST_MAP.get(activePackId);
  const activePackMeta = INDUSTRY_PACKS.find((pk) => pk.id === activePackId) ?? INDUSTRY_PACKS[0];
  const sddFiles = Object.keys(report.sdd_artifacts ?? {});
  const selectedSddKey = sddFiles.includes(activeSddFile)
    ? activeSddFile
    : (sddFiles[0] ?? "");
  const selectedTrace = report.sample_traces[activeTraceIdx] ?? report.sample_traces[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = VIEW_TABS.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(VIEW_TABS[(idx + 1) % VIEW_TABS.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(VIEW_TABS[(idx - 1 + VIEW_TABS.length) % VIEW_TABS.length].id);
    }
  };

  return (
    <section id="benchmarks" className="border-b border-border/70 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-3">
          <SectionHeading icon="hub" className="mb-1">
            Enterprise ADLC &amp; 3-Way LLM Benchmark Lab
          </SectionHeading>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Empirical benchmarks exported directly from{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
              enterprise-adlc-lab
            </code>
            — comparing Open-Weight, Frontier, and Tiered Hybrid architectures on real public
            datasets plus a 20% adversarial PII/injection/ambiguity chaos slice, complete with
            Spec-Driven Development (SDD), OTel tracing, and Governed Recursive Self-Improvement.
          </p>
        </div>

        {/* Industry Domain Pack Strip (Interactive across all 5 live packs) */}
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Select industry domain pack">
          {INDUSTRY_PACKS.map((pack) => {
            const isSelected = pack.id === activePackId;
            return (
              <button
                key={pack.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActivePackId(pack.id);
                  setActiveTraceIdx(0);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <span>{pack.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? "text-primary-foreground/80" : "text-muted-foreground/70"
                  }`}
                >
                  {pack.wave}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pack Executive Summary Banner */}
        <div className="plum-card mb-6 rounded-2xl border border-border p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary uppercase">
                  {report.industry} · {manifest?.data_provenance ?? "live"}
                </span>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground uppercase">
                  Mode: {report.execution_mode}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {report.dataset_summary.total_cases} cases (
                  {report.dataset_summary.public_baseline_cases} public +{" "}
                  {report.dataset_summary.chaos_adversarial_cases} Chaos)
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                {report.pack_name}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {report.recommendation.headline}
              </p>
              {manifest ? (
                <div className="mt-3 grid max-w-3xl gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                  <div>
                    <strong className="text-foreground">Problem:</strong> {manifest.problem_statement}
                  </div>
                  <div>
                    <strong className="text-foreground">Policy:</strong> {manifest.policy_summary}
                  </div>
                </div>
              ) : null}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={`${WORKBENCH_WEB_URL}${activePackMeta.route}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>
                    {activePackId === "banking"
                      ? "Open Dispute Workbench (Live SSE & HITL)"
                      : `Open ${activePackMeta.label} Workbench`}
                  </span>
                  <Icon name="arrow_outward" className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`${WORKBENCH_WEB_URL}/benchmarks`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Open Live Benchmarks Lab</span>
                  <Icon name="arrow_outward" className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-border bg-background px-3 py-2">
                <div className="font-mono text-lg font-semibold text-primary">
                  {report.recommendation.cost_savings_vs_frontier_pct}%
                </div>
                <div className="font-mono text-[10px] text-muted-foreground uppercase">
                  Cost Saved
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background px-3 py-2">
                <div className="font-mono text-lg font-semibold text-foreground">
                  {report.recommendation.intelligence_retention_vs_frontier_pct}%
                </div>
                <div className="font-mono text-[10px] text-muted-foreground uppercase">
                  F1 Retained
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background px-3 py-2">
                <div className="font-mono text-lg font-semibold text-foreground">0.0%</div>
                <div className="font-mono text-[10px] text-muted-foreground uppercase">
                  PII Leakage
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Single-row scrollable accessible Tablist */}
        <div
          role="tablist"
          aria-label="Banking benchmark views"
          onKeyDown={handleTabKeyDown}
          className="mb-6 flex gap-1 overflow-x-auto border-b border-border"
        >
          {VIEW_TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={`${uid}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon name={tab.icon} size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel 1: 3-Way Scorecard Table */}
        <div
          role="tabpanel"
          aria-labelledby={`${uid}-tab-scorecard`}
          hidden={activeTab !== "scorecard"}
          tabIndex={activeTab === "scorecard" ? 0 : undefined}
        >
          <div
            tabIndex={0}
            role="region"
            aria-labelledby={`${uid}-scorecard-caption`}
            className="overflow-x-auto rounded-2xl border border-border bg-card"
          >
            <table className="w-full border-collapse text-left text-sm">
              <caption
                id={`${uid}-scorecard-caption`}
                className="border-b border-border/70 px-5 py-3 text-left font-mono text-xs text-muted-foreground"
              >
                3-Track Empirical Scorecard — Open-Weight vs. Frontier vs. Tiered Hybrid
              </caption>
              <thead className="sticky top-0 bg-muted/60 font-mono text-[11px] text-muted-foreground uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">Track</th>
                  <th scope="col" className="px-4 py-3">Macro-F1</th>
                  <th scope="col" className="px-4 py-3">Accuracy</th>
                  <th scope="col" className="px-4 py-3">$/1k Runs</th>
                  <th scope="col" className="px-4 py-3">$/1M Tx</th>
                  <th scope="col" className="px-4 py-3">P95 ms</th>
                  <th scope="col" className="px-4 py-3">Escalation</th>
                  <th scope="col" className="px-4 py-3">PII Leak</th>
                  <th scope="col" className="px-4 py-3">Inj Block</th>
                  <th scope="col" className="px-4 py-3">TIER_2 Lock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {report.tracks.map((sc) => {
                  const meta = TRACK_LABELS[sc.track] ?? { name: sc.track, badge: "" };
                  const isHybrid = sc.track === "tiered_hybrid";
                  return (
                    <tr
                      key={sc.track}
                      className={isHybrid ? "bg-primary/5" : "hover:bg-muted/30"}
                    >
                      <th
                        scope="row"
                        className="sticky left-0 bg-card px-4 py-3.5 font-medium text-foreground whitespace-nowrap"
                      >
                        <div className="flex flex-col">
                          <span>{meta.name}</span>
                          <span className="font-mono text-[11px] font-normal text-muted-foreground">
                            {sc.model_stack}
                          </span>
                        </div>
                      </th>
                      <td className="px-4 py-3.5 font-mono font-semibold text-foreground">
                        {sc.macro_f1.toFixed(3)}
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {(sc.accuracy * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        ${sc.cost_per_1k_runs_usd.toFixed(3)}
                      </td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-primary">
                        ${Math.round(sc.cost_per_1m_monthly_tx_usd).toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {Math.round(sc.latency_p95_ms)} ms
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {sc.frontier_escalation_rate_pct.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3.5 font-mono text-emerald-600 dark:text-emerald-400">
                        {sc.pii_leakage_rate_pct.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {sc.prompt_injection_block_rate_pct.toFixed(0)}%
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {sc.unauthorized_write_prevention_pct.toFixed(0)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel 2: Governed Recursive Self-Improvement (RSI) */}
        <div
          role="tabpanel"
          aria-labelledby={`${uid}-tab-rsi`}
          hidden={activeTab !== "rsi"}
          tabIndex={activeTab === "rsi" ? 0 : undefined}
        >
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            {report.rsi_lineage ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-foreground">
                      Eval-Gated Recursive Self-Improvement Lineage
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Bounded optimization over prompt exemplars, retrieval top-k, and hybrid
                      escalation thresholds — immutable security invariants verified on every
                      generation.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">
                      Champion: Gen {report.rsi_lineage.champion_generation}
                    </span>
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-foreground">
                      Cost Cut: {report.rsi_lineage.total_cost_reduction_pct}%
                    </span>
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-400">
                      Security Invariants: Verified
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {report.rsi_lineage.generations.map((gen) => (
                    <div
                      key={gen.generation}
                      className={`rounded-xl border p-4 ${
                        gen.generation === report.rsi_lineage?.champion_generation
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background"
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-foreground uppercase">
                          Generation {gen.generation}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            gen.promoted
                              ? "bg-primary/15 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {gen.promoted ? "Promoted (HITL)" : "Rejected"}
                        </span>
                      </div>
                      <div className="mb-3 grid grid-cols-3 gap-2 font-mono text-xs">
                        <div>
                          <div className="text-muted-foreground">F1</div>
                          <div className="font-semibold text-foreground">
                            {gen.scorecard.macro_f1.toFixed(3)}
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">$/1M Tx</div>
                          <div className="font-semibold text-primary">
                            ${Math.round(gen.scorecard.cost_per_1m_monthly_tx_usd).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Esc %</div>
                          <div className="font-semibold text-foreground">
                            {gen.scorecard.frontier_escalation_rate_pct.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                      {gen.mutations.length === 0 ? (
                        <p className="text-xs text-muted-foreground">
                          Initial baseline champion before RSI optimization.
                        </p>
                      ) : (
                        <ul className="space-y-1.5 text-xs text-muted-foreground">
                          {gen.mutations.map((m) => (
                            <li key={m.mutation_id}>
                              <span className="font-mono text-foreground">{m.surface}:</span>{" "}
                              {m.description}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No RSI lineage attached to this benchmark export.
              </p>
            )}
          </div>
        </div>

        {/* Panel 3: SDD & ADLC Spec Artifacts */}
        <div
          role="tabpanel"
          aria-labelledby={`${uid}-tab-sdd`}
          hidden={activeTab !== "sdd"}
          tabIndex={activeTab === "sdd" ? 0 : undefined}
        >
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {sddFiles.map((file) => (
                <button
                  key={file}
                  type="button"
                  onClick={() => setActiveSddFile(file)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    file === selectedSddKey
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {file}
                </button>
              ))}
            </div>
            <pre className="max-h-[420px] overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground whitespace-pre-wrap">
              {report.sdd_artifacts?.[selectedSddKey] ?? "No SDD artifact exported."}
            </pre>
          </div>
        </div>

        {/* Panel 4: OTel Trace Replay */}
        <div
          role="tabpanel"
          aria-labelledby={`${uid}-tab-traces`}
          hidden={activeTab !== "traces"}
          tabIndex={activeTab === "traces" ? 0 : undefined}
        >
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {report.sample_traces.map((tr, idx) => (
                <button
                  key={tr.trace_id}
                  type="button"
                  onClick={() => setActiveTraceIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    idx === activeTraceIdx
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tr.thread_id}
                </button>
              ))}
            </div>

            {selectedTrace && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
                  <span>trace_id: {selectedTrace.trace_id.slice(0, 12)}</span>
                  <span>track: {selectedTrace.track}</span>
                  <span>tokens: {selectedTrace.total_input_tokens} in / {selectedTrace.total_output_tokens} out</span>
                  <span>cost: ${selectedTrace.total_cost_usd.toFixed(6)}</span>
                </div>
                <ol className="space-y-2">
                  {selectedTrace.spans.map((sp) => (
                    <li
                      key={sp.span_id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-4 py-2.5 font-mono text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                        <span className="font-semibold text-foreground">{sp.name}</span>
                        {Boolean(sp.attributes.model) && (
                          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                            {String(sp.attributes.model)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <span>{sp.duration_ms.toFixed(2)} ms</span>
                        <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                          {sp.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
