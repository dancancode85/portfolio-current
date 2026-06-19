/**
 * Edge cases: missing screenshot, footer tags stay clickable above reveal.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkCard } from "./work-card";

const item = {
  slug: "test",
  title: "Test Project",
  date: "2026-01-01",
  tags: ["education", "compliance"],
  excerpt: "Short excerpt.",
  hoverSummary: "Hover summary text.",
  links: [
    { label: "Case study", href: "/work/test" },
    { label: "Demo", href: "https://example.com", external: true },
  ],
};

describe("WorkCard", () => {
  it("renders title and excerpt", () => {
    render(<WorkCard item={item} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
    expect(screen.getByText("Short excerpt.")).toBeInTheDocument();
  });

  it("puts tags in footer outside reveal overlay", () => {
    render(<WorkCard item={item} />);
    const education = screen.getByRole("link", { name: "education" });
    expect(education.closest("footer")).toBeTruthy();
    expect(education.closest("[aria-hidden='true']")).toBeNull();
  });

  it("includes case study and demo links in footer", () => {
    render(<WorkCard item={item} />);
    expect(screen.getByRole("link", { name: "Case study" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Demo/ })).toBeInTheDocument();
  });
});
