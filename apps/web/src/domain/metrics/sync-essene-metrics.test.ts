import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import {
  DEFAULT_METRICS,
  readMetricsFile,
  syncEsseneMetrics,
} from "./sync-essene-metrics";

const FIXTURE = {
  version: 1,
  constants_version: 1,
  estimated_tokens_saved: 1000,
  estimated_ml_water: 42,
  events: {
    prewake: 2,
    close: 3,
    index_rebuilds: 1,
    meltdowns_prevented: 1,
    close_with_dirty_tree: 0,
    latent_ready_detected: 0,
    latent_realized: 0,
    red_car_alerts: 0,
    red_car_acked: 0,
  },
  last_updated: "2026-06-18T00:00:00.000Z",
};

describe("syncEsseneMetrics", () => {
  let tempRoot = "";

  afterEach(() => {
    tempRoot = "";
  });

  it("reads and validates metrics fixture", () => {
    const parsed = readMetricsFile(JSON.stringify(FIXTURE));
    expect(parsed.estimated_ml_water).toBe(42);
  });

  it("writes metrics when source exists", () => {
    tempRoot = mkdtempSync(join(tmpdir(), "essene-metrics-"));
    const source = join(tempRoot, "source.json");
    const dest = join(tempRoot, "dest.json");
    writeFileSync(source, JSON.stringify(FIXTURE), "utf8");

    const result = syncEsseneMetrics({ sourcePath: source, destPath: dest });
    expect(result.wrote).toBe(true);
    const written = JSON.parse(readFileSync(dest, "utf8"));
    expect(written.estimated_tokens_saved).toBe(1000);
  });

  it("dry-run does not write", () => {
    tempRoot = mkdtempSync(join(tmpdir(), "essene-metrics-"));
    const source = join(tempRoot, "source.json");
    const dest = join(tempRoot, "dest.json");
    writeFileSync(source, JSON.stringify(FIXTURE), "utf8");

    const result = syncEsseneMetrics({
      sourcePath: source,
      destPath: dest,
      dryRun: true,
    });
    expect(result.wrote).toBe(false);
    expect(() => readFileSync(dest, "utf8")).toThrow();
  });

  it("uses defaults when source missing", () => {
    tempRoot = mkdtempSync(join(tmpdir(), "essene-metrics-"));
    const dest = join(tempRoot, "dest.json");
    mkdirSync(tempRoot, { recursive: true });

    const result = syncEsseneMetrics({
      sourcePath: join(tempRoot, "missing.json"),
      destPath: dest,
      useDefaultsOnMissing: true,
    });
    expect(result.usedDefaults).toBe(true);
    const written = JSON.parse(readFileSync(dest, "utf8"));
    expect(written.estimated_ml_water).toBe(DEFAULT_METRICS.estimated_ml_water);
  });
});
