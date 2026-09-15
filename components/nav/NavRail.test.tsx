import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NavRail } from "./NavRail";

describe("NavRail", () => {
  it("renders every nav item as a link", () => {
    render(<NavRail activeId="hero" />);
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("marks the active item with aria-current", () => {
    render(<NavRail activeId="projects" />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });
});
