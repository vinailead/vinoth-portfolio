import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IndustryStandardsSection } from "./IndustryStandardsSection";

describe("IndustryStandardsSection", () => {
  it("displays Composable Workflows by default and switches across all four frontier & open-source engineering pillars", async () => {
    const user = userEvent.setup();
    render(<IndustryStandardsSection />);

    expect(
      screen.getByRole("heading", { name: "Deterministic Orchestration & Tool Contracts" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Evals & Model Routing/i }));
    expect(
      screen.getByRole("heading", { name: "Benchmark-Driven Frontier & Open-Weight Tiering" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Grounding & Security/i }));
    expect(
      screen.getByRole("heading", { name: "Enterprise Retrieval & Defense-in-Depth" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /LLMOps & Oversight/i }));
    expect(
      screen.getByRole("heading", { name: "Production Governance & Human Accountability" })
    ).toBeInTheDocument();
  });

  it("renders native details/summary FAQ items", () => {
    render(<IndustryStandardsSection />);
    expect(
      screen.getByText("How do you decide whether a workflow actually needs AI?")
    ).toBeInTheDocument();
  });
});
