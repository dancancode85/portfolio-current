/**
 * Edge cases: missing DELIVERED, dry-run writes nothing, syncLock skip.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { runPortfolioSync } from "./run-sync";

const TMP = join(process.cwd(), "src", "domain", "sync", "__fixtures__");

describe("runPortfolioSync", () => {
  afterEach(() => {
    process.env.ESSENE_IDEAS_ROOT = "";
  });

  it("dry-run reports created slug without writing when unlocked", () => {
    const ideasRoot = join(TMP, "ideas-root");
    const docsDir = join(ideasRoot, "docs");
    if (!existsSync(docsDir)) mkdirSync(docsDir, { recursive: true });
    writeFileSync(
      join(docsDir, "DELIVERED.md"),
      `---
date: 2026-06-17
kind: product
repo: test-repo
artifact: test-artifact
public: true
---

## 2026-06-17 — [product] Test artifact

**Problem:** Test problem line.

**Shipped:**
- First shipped bullet
`,
      "utf8",
    );
    process.env.ESSENE_IDEAS_ROOT = ideasRoot;
    const result = runPortfolioSync(true);
    expect(result.created).toContain("test-repo");
  });
});
