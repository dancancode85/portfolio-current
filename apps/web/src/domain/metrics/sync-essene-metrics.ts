import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const metricsSchema = z.object({
  version: z.number().int().positive(),
  constants_version: z.number().int().nonnegative(),
  estimated_tokens_saved: z.number().nonnegative(),
  estimated_ml_water: z.number().nonnegative(),
  events: z.object({
    prewake: z.number().nonnegative(),
    close: z.number().nonnegative(),
    index_rebuilds: z.number().nonnegative(),
    meltdowns_prevented: z.number().nonnegative(),
    close_with_dirty_tree: z.number().nonnegative(),
    latent_ready_detected: z.number().nonnegative(),
    latent_realized: z.number().nonnegative(),
    red_car_alerts: z.number().nonnegative(),
    red_car_acked: z.number().nonnegative(),
  }),
  last_updated: z.string().min(1),
});

export type EsseneMetrics = z.infer<typeof metricsSchema>;

export const DEFAULT_METRICS: EsseneMetrics = {
  version: 1,
  constants_version: 1,
  estimated_tokens_saved: 136072,
  estimated_ml_water: 81,
  events: {
    prewake: 1,
    close: 9,
    index_rebuilds: 1,
    meltdowns_prevented: 0,
    close_with_dirty_tree: 5,
    latent_ready_detected: 0,
    latent_realized: 0,
    red_car_alerts: 0,
    red_car_acked: 0,
  },
  last_updated: new Date(0).toISOString(),
};

export function readMetricsFile(raw: string): EsseneMetrics {
  return metricsSchema.parse(JSON.parse(raw));
}

export type SyncMetricsOptions = {
  sourcePath: string;
  destPath: string;
  dryRun?: boolean;
  useDefaultsOnMissing?: boolean;
};

export type SyncMetricsResult = {
  wrote: boolean;
  usedDefaults: boolean;
  sourcePath: string;
  destPath: string;
};

export function resolveMetricsSource(root: string): string {
  const env = process.env.ESSENE_METRICS_PATH;
  if (env) return env;
  return join(root, "..", "essenei-template", "docs", "essene-metrics.json");
}

export function resolveMetricsDest(root: string): string {
  return join(root, "content", "essene-metrics.json");
}

export function syncEsseneMetrics(options: SyncMetricsOptions): SyncMetricsResult {
  const { sourcePath, destPath, dryRun = false, useDefaultsOnMissing = false } = options;
  let metrics: EsseneMetrics;
  let usedDefaults = false;

  if (existsSync(sourcePath)) {
    metrics = readMetricsFile(readFileSync(sourcePath, "utf8"));
  } else if (useDefaultsOnMissing) {
    metrics = DEFAULT_METRICS;
    usedDefaults = true;
  } else {
    throw new Error(`Metrics source not found: ${sourcePath}`);
  }

  if (!dryRun) {
    writeFileSync(destPath, `${JSON.stringify(metrics, null, 2)}\n`, "utf8");
  }

  return { wrote: !dryRun, usedDefaults, sourcePath, destPath };
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../../../../");

function main() {
  const dryRun = process.argv.includes("--dry-run");
  const useDefaults = process.argv.includes("--use-defaults");
  try {
    const result = syncEsseneMetrics({
      sourcePath: resolveMetricsSource(ROOT),
      destPath: resolveMetricsDest(ROOT),
      dryRun,
      useDefaultsOnMissing: useDefaults,
    });
    const action = dryRun ? "would write" : result.wrote ? "wrote" : "skipped";
    console.log(`${action} ${result.destPath} from ${result.sourcePath}`);
    if (result.usedDefaults) console.log("(used default metrics — source missing)");
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

if (process.argv[1]?.includes("sync-essene-metrics")) {
  main();
}
