import type { WorkItem } from "../content/load-content";
import type { DeliveredEntry } from "./parse-delivered";

export type SyncConfig = {
  slugMap: Record<string, string>;
  defaultTags: Record<string, string[]>;
};

export type WorkDraft = Omit<WorkItem, "slug"> & {
  slug: string;
  syncLock?: boolean;
};

function kebabArtifact(artifact: string): string {
  return artifact.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function resolveSlug(entry: DeliveredEntry, config: SyncConfig): string {
  const artifact = entry.meta.artifact ?? "";
  if (artifact && config.slugMap[artifact]) return config.slugMap[artifact];
  if (entry.meta.repo) return entry.meta.repo;
  return kebabArtifact(artifact || entry.title);
}

export function deliveredToWorkDraft(
  entry: DeliveredEntry,
  slug: string,
  config: SyncConfig,
): WorkDraft {
  const repo = entry.meta.repo ?? slug;
  const tags = config.defaultTags[repo] ?? config.defaultTags[slug] ?? ["product", repo];

  const hoverSummary =
    entry.shipped.length >= 2
      ? `${entry.shipped[0]} ${entry.shipped[1]}`
      : (entry.shipped[0] ?? entry.problem);

  return {
    slug,
    title: entry.title,
    date: entry.meta.date ?? "1970-01-01",
    tags,
    excerpt: entry.problem || entry.title,
    hoverSummary,
    links: [{ label: "Case study", href: `/work/${slug}` }],
  };
}

export function mergeWorkItem(
  existing: (WorkItem & { syncLock?: boolean }) | null,
  draft: WorkDraft,
): WorkDraft | null {
  if (existing?.syncLock) return null;

  if (!existing) return draft;

  return {
    ...existing,
    date: draft.date,
    excerpt: draft.excerpt,
    hoverSummary: draft.hoverSummary,
    title: existing.title || draft.title,
    tags: existing.tags.length > 0 ? existing.tags : draft.tags,
    links: existing.links.length > 0 ? existing.links : draft.links,
    screenshot: existing.screenshot ?? draft.screenshot,
    syncLock: existing.syncLock,
  };
}
