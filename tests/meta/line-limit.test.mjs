/**
 * Line limit meta test — warn at 250, fail at 301.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL("../..", import.meta.url)));
const SCOPES = ["domain", "api", "components", "hooks"];
const WARN = 250;
const FAIL = 301;

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "node_modules" || name === ".next" || name === "dist") continue;
      walk(full, acc);
    } else if (/\.(ts|tsx|js|jsx|mjs)$/.test(name)) {
      acc.push(full);
    }
  }
  return acc;
}

function inScope(rel) {
  const parts = rel.split(/[/\\]/);
  return SCOPES.some((s) => parts.includes(s));
}

describe("line-limit meta", () => {
  it("warns at 250 and fails at 301 for scoped source files", () => {
    const roots = [join(ROOT, "apps")];
    const warnings = [];
    const failures = [];

    for (const base of roots) {
      let files = [];
      try {
        files = walk(base);
      } catch {
        continue;
      }
      for (const file of files) {
        const rel = relative(ROOT, file);
        if (!inScope(rel)) continue;
        const lines = readFileSync(file, "utf8").split(/\r?\n/).length;
        if (lines >= FAIL) failures.push(`${rel}: ${lines} lines`);
        else if (lines >= WARN) warnings.push(`${rel}: ${lines} lines`);
      }
    }

    for (const w of warnings) console.warn(`[line-limit WARN] ${w}`);
    assert.equal(
      failures.length,
      0,
      `Files exceed ${FAIL} lines:\n${failures.join("\n")}`,
    );
  });
});
