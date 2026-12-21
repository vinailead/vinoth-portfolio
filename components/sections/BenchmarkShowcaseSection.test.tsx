import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BenchmarkShowcaseSection } from "./BenchmarkShowcaseSection";

describe("BenchmarkShowcaseSection", () => {
  it("renders the 3-way Banking scorecard and switches between RSI, SDD, and Trace tabs", () => {
    render(<BenchmarkShowcaseSection />);

    expect(
      screen.getByText(/Enterprise ADLC & 3-Way LLM Benchmark Lab/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Track A: Open-Weight/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Track B: Frontier API/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Track C: Tiered Hybrid/i).length).toBeGreaterThanOrEqual(1);

    expect(
      screen.getByRole("link", { name: /Open Dispute Workbench/i }),
    ).toHaveAttribute("href", "http://localhost:3001/disputes");
    expect(
      screen.getByRole("link", { name: /Open Live Benchmarks Lab/i }),
    ).toHaveAttribute("href", "http://localhost:3001/benchmarks");
    expect(screen.queryByRole("tab", { name: /Live Run/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Governed RSI Loop/i }));
    expect(
      screen.getByText(/Eval-Gated Recursive Self-Improvement Lineage/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /SDD & ADLC Spec/i }));
    expect(screen.getByRole("button", { name: "problem.md" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /OTel Trace Replay/i }));
    expect(screen.getByText(/trace_id:/i)).toBeInTheDocument();
  });
});
