import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { EsseneFeature } from "@/domain/content/load-essene";
import { EsseneFeatureGrid } from "./essene-feature-grid";

const FEATURES: EsseneFeature[] = [
  {
    emoji: "🌾",
    title: "File-first context",
    caption: "WAKE_UP, loops.",
    modalId: "file-first",
  },
];

describe("EsseneFeatureGrid", () => {
  it("opens modal with feature title on tile click", () => {
    const onOpen = vi.fn();
    render(<EsseneFeatureGrid features={FEATURES} onOpenModal={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: /File-first context/i }));
    expect(onOpen).toHaveBeenCalledWith("file-first");
  });
});
