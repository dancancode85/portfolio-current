import { describe, expect, it } from "vitest";
import { loadEssene } from "./load-essene";

describe("loadEssene", () => {
  it("loads mission, features, and merged metric stacks", () => {
    const essene = loadEssene();
    expect(essene.headline).toContain("Essene");
    expect(essene.features.length).toBeGreaterThanOrEqual(8);
    expect(essene.stacks.length).toBe(4);
    expect(essene.stacks[0]?.value).toBeGreaterThanOrEqual(0);
    expect(essene.stacks.every((s) => s.maxValue >= s.value)).toBe(true);
    expect(essene.modals["name-lore"]?.loreRows?.length).toBeGreaterThan(0);
  });

  it("exposes iteration cards with modal ids", () => {
    const essene = loadEssene();
    expect(essene.iteration.cards.length).toBe(4);
    expect(essene.modals[essene.iteration.cards[0]!.modalId]).toBeDefined();
  });
});
