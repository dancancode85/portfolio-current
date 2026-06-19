import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EsseneCallout } from "./essene-callout";

describe("EsseneCallout", () => {
  it("renders title and CTA link", () => {
    render(
      <EsseneCallout
        title="Essene"
        subtitle="One loop. One sprint."
        cta="Explore the system"
        href="/essene"
      />,
    );
    expect(screen.getByRole("heading", { name: "Essene" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore the system" })).toHaveAttribute(
      "href",
      "/essene",
    );
  });
});
