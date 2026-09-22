import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EducationSection } from "./EducationSection";

describe("EducationSection", () => {
  it("renders each degree with its institution", () => {
    render(<EducationSection />);
    expect(screen.getByText("MBA")).toBeInTheDocument();
    expect(screen.getByText(/university of sheffield/i)).toBeInTheDocument();
  });

  it("renders each certification", () => {
    render(<EducationSection />);
    expect(screen.getByText("Google AI Professional Certificate")).toBeInTheDocument();
    expect(screen.getByText("Claude 101")).toBeInTheDocument();
  });
});
