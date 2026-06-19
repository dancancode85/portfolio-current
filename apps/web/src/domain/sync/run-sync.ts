import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { workItemSchema } from "../content/load-content";
import {
  deliveredToWorkDraft,
  mergeWorkItem,
  resolveSlug,
  type SyncConfig,
} from "./merge-work-item";
import { filterPublicProducts, parseDelivered } from "./parse-delivered";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../../../../");
const CONTENT_WORK = join(ROOT, "content", "work");
const SYNC_CONFIG_PATH = join(CONTENT_WORK, "_sync.json");

export type SyncResult = {
  created: string[];
  updated: string[];
  skipped: string[];
  unchanged: string[];
};

function resolveDeliveredPath(): string {
  const env = process.env.ESSENE_IDEAS_ROOT;
  if (env) return join(env, "docs", "DELIVERED.md");
  return join(ROOT, "..", "essenei-ideas", "docs", "DELIVERED.md");
}

function loadSyncConfig(): SyncConfig {
  if (!existsSync(SYNC_CONFIG_PATH)) {
    return { slugMap: {}, defaultTags: {} };
  }
  const raw = JSON.parse(readFileSync(SYNC_CONFIG_PATH, "utf8")) as SyncConfig;
  return {
    slugMap: raw.slugMap ?? {},
    defaultTags: raw.defaultTags ?? {},
  };
}

function readExistingWork(slug: string) {
  const path = join(CONTENT_WORK, `${slug}.json`);
  if (!existsSync(path)) return null;
  const parsed = JSON.parse(readFileSync(path, "utf8"));
  return workItemSchema.parse(parsed);
}

function writeWork(slug: string, item: Record<string, unknown>) {
  const validated = workItemSchema.parse(item);
  const path = join(CONTENT_WORK, `${slug}.json`);
  writeFileSync(path, `${JSON.stringify(validated, null, 2)}\n`, "utf8");
}

export function runPortfolioSync(dryRun = false): SyncResult {
  const deliveredPath = resolveDeliveredPath();
  if (!existsSync(deliveredPath)) {
    throw new Error(`DELIVERED.md not found: ${deliveredPath}`);
  }

  const config = loadSyncConfig();
  const products = filterPublicProducts(
    parseDelivered(readFileSync(deliveredPath, "utf8")),
  );

  const result: SyncResult = {
    created: [],
    updated: [],
    skipped: [],
    unchanged: [],
  };

  for (const entry of products) {
    const slug = resolveSlug(entry, config);
    const existing = readExistingWork(slug);
    const draft = deliveredToWorkDraft(entry, slug, config);
    const merged = mergeWorkItem(existing, draft);

    if (merged === null) {
      result.skipped.push(slug);
      continue;
    }

    const before = existing ? JSON.stringify(existing) : "";
    const after = JSON.stringify(merged);

    if (before === after) {
      result.unchanged.push(slug);
      continue;
    }

    if (!dryRun) writeWork(slug, merged);

    if (existing) result.updated.push(slug);
    else result.created.push(slug);
  }

  return result;
}

function main() {
  const dryRun = process.argv.includes("--dry-run");
  try {
    const result = runPortfolioSync(dryRun);
    const mode = dryRun ? "[dry-run] " : "";
    console.log(
      `${mode}portfolio:sync — created ${result.created.length}, updated ${result.updated.length}, skipped ${result.skipped.length} (syncLock), unchanged ${result.unchanged.length}`,
    );
    if (result.created.length) console.log(`  created: ${result.created.join(", ")}`);
    if (result.updated.length) console.log(`  updated: ${result.updated.join(", ")}`);
    if (result.skipped.length) console.log(`  skipped: ${result.skipped.join(", ")}`);
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

if (process.argv[1]?.includes("run-sync")) {
  main();
}
