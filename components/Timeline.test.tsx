import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Timeline } from "./Timeline";
import type { TimelineEvent } from "@/data/timeline";

const events: TimelineEvent[] = [
  { date: "2026-03-01", title: "Second", description: "second desc" },
  { date: "2026-01-01", title: "First", description: "first desc" },
];

describe("Timeline", () => {
  it("renders events in chronological order regardless of input order", () => {
    render(<Timeline events={events} />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((el) => el.textContent);
    expect(titles).toEqual(["First", "Second"]);
  });

  it("never renders the word 'gap'", () => {
    render(<Timeline events={events} />);
    expect(screen.queryByText(/gap/i)).not.toBeInTheDocument();
  });
});
