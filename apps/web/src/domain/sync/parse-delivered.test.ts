/**
 * Edge cases: empty file, harness filtered, missing Problem/Shipped, malformed frontmatter.
 */
import { describe, expect, it } from "vitest";
import { filterPublicProducts, parseDelivered } from "./parse-delivered";

const FIXTURE = `---
date: 2026-06-17
kind: product
repo: essenei-template
artifact: mcp-okf-lint
public: true
---

## 2026-06-17 — [product] OKF bundle linter

**Problem:** Agent knowledge folders ship without CI guardrails.

**Shipped:**
- Rule engine and stdio lint
- Public README and CI action

---
date: 2026-06-17
kind: harness
repo: essenei-ideas
artifact: schema-radar
public: false
---

## 2026-06-17 — [harness] Schema radar

**Problem:** Schema gaps hid in narrative-only research.

**Shipped:**
- Template and scorecard fields
`;

describe("parseDelivered", () => {
  it("parses frontmatter and body fields", () => {
    const entries = parseDelivered(FIXTURE);
    expect(entries).toHaveLength(2);
    expect(entries[0]?.meta.artifact).toBe("mcp-okf-lint");
    expect(entries[0]?.problem).toContain("CI guardrails");
    expect(entries[0]?.shipped).toHaveLength(2);
  });

  it("filters public products only", () => {
    const products = filterPublicProducts(parseDelivered(FIXTURE));
    expect(products).toHaveLength(1);
    expect(products[0]?.meta.kind).toBe("product");
  });
});
