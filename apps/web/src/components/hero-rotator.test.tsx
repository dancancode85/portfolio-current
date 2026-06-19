/**
 * Edge cases: empty statements, single statement, reduced motion.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroRotator } from "./hero-rotator";

describe("HeroRotator", () => {
  it("renders first statement initially", () => {
    render(
      <HeroRotator statements={["One", "Two"]} finale="Finale" intervalMs={99999} />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One");
  });

  it("exposes polite live region", () => {
    render(
      <HeroRotator statements={["A"]} finale="Essene Studio · by Dan" />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("A");
    expect(document.querySelector("[aria-live='polite']")).toBeTruthy();
  });
});
