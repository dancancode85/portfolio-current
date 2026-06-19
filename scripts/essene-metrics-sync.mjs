import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

const result = spawnSync(
  "npx",
  ["tsx", "src/domain/metrics/sync-essene-metrics.ts", ...args],
  { cwd: join(ROOT, "apps", "web"), stdio: "inherit", shell: true },
);

process.exit(result.status ?? 1);
