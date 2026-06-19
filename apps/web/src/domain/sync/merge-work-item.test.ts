/**
 * Edge cases: syncLock skip, preserve screenshot/tags/links/title, partial update.
 */
import { describe, expect, it } from "vitest";
import type { WorkItem } from "../content/load-content";
import {
  deliveredToWorkDraft,
  mergeWorkItem,
  resolveSlug,
  type SyncConfig,
} from "./merge-work-item";
import type { DeliveredEntry } from "./parse-delivered";

const CONFIG: SyncConfig = {
  slugMap: { "mcp-okf-lint": "essenei-template" },
  defaultTags: { "essenei-template": ["product", "MCP"] },
};

const ENTRY: DeliveredEntry = {
  meta: {
    date: "2026-06-17",
    kind: "product",
    repo: "essenei-template",
    artifact: "mcp-okf-lint",
    public: "true",
  },
  title: "OKF bundle linter",
  problem: "Agent knowledge folders ship without CI guardrails.",
  shipped: ["Rule engine and stdio lint", "Public README and CI action"],
};

describe("resolveSlug", () => {
  it("uses slugMap then repo then artifact", () => {
    expect(resolveSlug(ENTRY, CONFIG)).toBe("essenei-template");
  });
});

describe("deliveredToWorkDraft", () => {
  it("maps DELIVERED fields to work JSON shape", () => {
    const draft = deliveredToWorkDraft(ENTRY, "essenei-template", CONFIG);
    expect(draft.date).toBe("2026-06-17");
    expect(draft.excerpt).toContain("CI guardrails");
    expect(draft.hoverSummary).toContain("Rule engine");
    expect(draft.tags).toEqual(["product", "MCP"]);
  });
});

describe("mergeWorkItem", () => {
  const existing: WorkItem & { syncLock?: boolean } = {
    slug: "essenei-template",
    title: "Essenei Control Tower",
    date: "2025-09-01",
    tags: ["agentic", "harness"],
    excerpt: "Hand excerpt.",
    hoverSummary: "Hand summary.",
    links: [{ label: "Essene", href: "/essene" }],
    screenshot: "/work/essenei-template.svg",
    syncLock: true,
  };

  it("returns null when syncLock is true", () => {
    const draft = deliveredToWorkDraft(ENTRY, "essenei-template", CONFIG);
    expect(mergeWorkItem(existing, draft)).toBeNull();
  });

  it("updates only date, excerpt, hoverSummary when unlocked", () => {
    const unlocked = { ...existing, syncLock: undefined };
    const draft = deliveredToWorkDraft(ENTRY, "essenei-template", CONFIG);
    const merged = mergeWorkItem(unlocked, draft);
    expect(merged?.date).toBe("2026-06-17");
    expect(merged?.excerpt).toContain("CI guardrails");
    expect(merged?.title).toBe("Essenei Control Tower");
    expect(merged?.screenshot).toBe("/work/essenei-template.svg");
    expect(merged?.tags).toEqual(["agentic", "harness"]);
  });

  it("creates full item when no existing file", () => {
    const draft = deliveredToWorkDraft(ENTRY, "mcp-okf-lint", {
      slugMap: {},
      defaultTags: {},
    });
    const merged = mergeWorkItem(null, draft);
    expect(merged?.slug).toBe("mcp-okf-lint");
    expect(merged?.links[0]?.href).toBe("/work/mcp-okf-lint");
  });
});
