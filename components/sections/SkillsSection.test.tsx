import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "./SkillsSection";

describe("SkillsSection", () => {
  it("renders each skill category with its items", () => {
    render(<SkillsSection />);
    expect(screen.getByText("Context & Harness Engineering")).toBeInTheDocument();
    expect(screen.getByText("Durable StateGraphs, checkpoints & interrupt() HITL")).toBeInTheDocument();
  });
});
