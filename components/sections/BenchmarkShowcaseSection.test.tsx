import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BenchmarkShowcaseSection } from "./BenchmarkShowcaseSection";

describe("BenchmarkShowcaseSection", () => {
  it("renders all 5 live domain packs and switches tabs and packs cleanly", () => {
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

    fireEvent.click(screen.getByRole("tab", { name: /SDD & ADLC Spec/i }));
    expect(screen.getByRole("button", { name: "problem.md" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /OTel Trace Replay/i }));
    expect(screen.getByText(/trace_id:/i)).toBeInTheDocument();

    // Switch across all remaining live domain packs
    fireEvent.click(screen.getByRole("button", { name: /Insurance/i }));
    expect(screen.getByRole("link", { name: /Open Insurance Workbench/i })).toHaveAttribute(
      "href",
      "http://localhost:3001/insurance",
    );

    fireEvent.click(screen.getByRole("button", { name: /Retail/i }));
    expect(screen.getByRole("link", { name: /Open Retail Workbench/i })).toHaveAttribute(
      "href",
      "http://localhost:3001/packs/retail",
    );

    fireEvent.click(screen.getByRole("button", { name: /Digital Marketing/i }));
    expect(
      screen.getByRole("link", { name: /Open Digital Marketing Workbench/i }),
    ).toHaveAttribute("href", "http://localhost:3001/packs/marketing");
  });
});
