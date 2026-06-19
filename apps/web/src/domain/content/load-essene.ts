import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { readMetricsFile, type EsseneMetrics } from "../metrics/sync-essene-metrics";

const CONTENT_ROOT = join(process.cwd(), "../../content");

const stackDefSchema = z.object({
  metricKey: z.string().min(1),
  label: z.string().min(1),
  emoji: z.string().min(1),
});

const featureSchema = z.object({
  emoji: z.string().min(1),
  title: z.string().min(1),
  caption: z.string().min(1),
  modalId: z.string().min(1),
});

const iterationCardSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  modalId: z.string().min(1),
});

const loreRowSchema = z.object({
  idea: z.string().min(1),
  meaning: z.string().min(1),
});

const modalSchema = z.object({
  title: z.string().min(1),
  tagline: z.string().optional(),
  paragraphs: z.array(z.string()).default([]),
  loreRows: z.array(loreRowSchema).optional(),
});

const esseneFileSchema = z.object({
  kicker: z.string().min(1),
  headline: z.string().min(1),
  mission: z.string().min(1),
  lore: z.object({
    teaser: z.string().min(1),
    cta: z.string().min(1),
    modalId: z.string().min(1),
  }),
  metricsDisclaimer: z.string().min(1),
  methodologyCta: z.string().min(1),
  methodologyModalId: z.string().min(1),
  metricDefaults: z.object({
    estimated_ml_water: z.number().nonnegative(),
    estimated_tokens_saved: z.number().nonnegative(),
    events: z.object({
      meltdowns_prevented: z.number().nonnegative(),
      close: z.number().nonnegative(),
    }),
  }),
  stacks: z.array(stackDefSchema).min(1),
  features: z.array(featureSchema).min(1),
  iteration: z.object({
    title: z.string().min(1),
    subtitle: z.string().optional(),
    cards: z.array(iterationCardSchema).min(1),
  }),
  modals: z.record(z.string(), modalSchema),
});

export type EsseneModal = z.infer<typeof modalSchema>;
export type EsseneFeature = z.infer<typeof featureSchema>;
export type EsseneIterationCard = z.infer<typeof iterationCardSchema>;

export type MetricStack = {
  metricKey: string;
  label: string;
  emoji: string;
  value: number;
  maxValue: number;
};

export type EsseneContent = Omit<z.infer<typeof esseneFileSchema>, "metricDefaults"> & {
  stacks: MetricStack[];
};

function resolveMetricValue(metrics: EsseneMetrics, key: string): number {
  if (key === "estimated_ml_water") return metrics.estimated_ml_water;
  if (key === "estimated_tokens_saved") return metrics.estimated_tokens_saved;
  if (key === "events.meltdowns_prevented") return metrics.events.meltdowns_prevented;
  if (key === "events.close") return metrics.events.close;
  return 0;
}

function loadMetricsFile(defaults: z.infer<typeof esseneFileSchema>["metricDefaults"]): EsseneMetrics {
  const path = join(CONTENT_ROOT, "essene-metrics.json");
  if (!existsSync(path)) {
    return {
      version: 1,
      constants_version: 1,
      estimated_ml_water: defaults.estimated_ml_water,
      estimated_tokens_saved: defaults.estimated_tokens_saved,
      events: {
        prewake: 0,
        close: defaults.events.close,
        index_rebuilds: 0,
        meltdowns_prevented: defaults.events.meltdowns_prevented,
        close_with_dirty_tree: 0,
        latent_ready_detected: 0,
        latent_realized: 0,
        red_car_alerts: 0,
        red_car_acked: 0,
      },
      last_updated: new Date(0).toISOString(),
    };
  }
  return readMetricsFile(readFileSync(path, "utf8"));
}

function buildStacks(
  defs: z.infer<typeof stackDefSchema>[],
  metrics: EsseneMetrics,
): MetricStack[] {
  const values = defs.map((def) => ({
    ...def,
    value: resolveMetricValue(metrics, def.metricKey),
  }));
  const maxValue = Math.max(...values.map((v) => v.value), 1);
  return values.map((v) => ({ ...v, maxValue }));
}

export function loadEssene(): EsseneContent {
  const raw = readFileSync(join(CONTENT_ROOT, "essene.json"), "utf8");
  const parsed = esseneFileSchema.parse(JSON.parse(raw));
  const metrics = loadMetricsFile(parsed.metricDefaults);
  const stacks = buildStacks(parsed.stacks, metrics);
  const { metricDefaults: _ignored, stacks: _stackDefs, ...rest } = parsed;
  return { ...rest, stacks };
}
