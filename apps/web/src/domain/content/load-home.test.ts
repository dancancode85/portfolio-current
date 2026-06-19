import { describe, expect, it } from "vitest";
import { loadHome } from "./load-home";

describe("loadHome", () => {
  it("loads essene callout and writing/ranting blocks", () => {
    const home = loadHome();
    expect(home.essene.title).toBe("Essene");
    expect(home.writing.href).toBe("/writing");
    expect(home.ranting.href).toBe("/ranting");
    expect(home.footer.links.length).toBeGreaterThanOrEqual(3);
  });
});
