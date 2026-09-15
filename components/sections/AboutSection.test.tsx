import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { AboutSection } from "./AboutSection";

describe("AboutSection", () => {
  it("never mentions 'gap' anywhere in rendered content", () => {
    const { container } = render(<AboutSection />);
    expect(container.textContent).not.toMatch(/gap/i);
  });
});
