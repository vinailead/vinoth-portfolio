import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceSection } from "./ExperienceSection";

describe("ExperienceSection", () => {
  it("renders each impact stat value and label", () => {
    render(<ExperienceSection />);
    expect(screen.getByText("$27M")).toBeInTheDocument();
    expect(screen.getByText(/annual cost-to-serve savings delivered at verizon/i)).toBeInTheDocument();
  });

  it("renders the Verizon role with its bullets", () => {
    render(<ExperienceSection />);
    expect(screen.getByText("Verizon")).toBeInTheDocument();
    expect(screen.getByText(/\$400M agentic AI transformation roadmap/i)).toBeInTheDocument();
  });
});
