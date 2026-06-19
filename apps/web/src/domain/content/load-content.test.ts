/**
 * Edge cases: empty slug, path traversal, missing work file.
 */
import { describe, expect, it } from "vitest";
import {
  loadAllWork,
  loadHero,
  loadInterests,
  loadSkills,
  loadWorkBySlug,
  newestWork,
} from "./load-content";

describe("load-content", () => {
  it("loads hero with 14 statements and finale", () => {
    const hero = loadHero();
    expect(hero.statements).toHaveLength(14);
    expect(hero.finale).toBe("Essene Studio · by Dan");
  });

  it("loads skills sections without bar fields", () => {
    const { sections } = loadSkills();
    expect(sections.length).toBeGreaterThanOrEqual(6);
    for (const s of sections) {
      expect(s.items.length).toBeGreaterThan(0);
      expect(Object.keys(s)).not.toContain("barPercent");
    }
  });

  it("loads interests with joke bars and road to 100 apps at 4%", () => {
    const data = loadInterests();
    expect(data.roadTo100Apps.percent).toBe(4);
    expect(data.decoyGrid).toHaveLength(5);
    expect(data.decoyGrid[0]).toHaveLength(5);
  });

  it("sorts work newest-first", () => {
    const work = loadAllWork();
    expect(work[0]?.slug).toBe("mcp-okf-lint");
    expect(newestWork(5)).toHaveLength(5);
  });

  it("returns null for invalid slug", () => {
    expect(loadWorkBySlug("")).toBeNull();
    expect(loadWorkBySlug("../etc/passwd")).toBeNull();
    expect(loadWorkBySlug("nonexistent")).toBeNull();
  });
});
