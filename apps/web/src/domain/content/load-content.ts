/**
 * Edge cases: missing files, malformed JSON, empty arrays, invalid dates.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const CONTENT_ROOT = join(process.cwd(), "../../content");

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  external: z.boolean().optional(),
});

export const workItemSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tags: z.array(z.string()),
  excerpt: z.string().min(1),
  hoverSummary: z.string().min(1),
  links: z.array(linkSchema),
  screenshot: z.string().optional(),
  body: z.string().optional(),
  syncLock: z.boolean().optional(),
});

export type WorkItem = z.infer<typeof workItemSchema>;

const heroSchema = z.object({
  statements: z.array(z.string().min(1)).min(1),
  finale: z.string().min(1),
});

const skillSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  items: z.array(z.string().min(1)),
});

const skillsSchema = z.object({
  sections: z.array(skillSectionSchema).min(1),
});

const interestsSchema = z.object({
  forumHud: z.object({
    label: z.string(),
    stats: z.array(z.object({ key: z.string(), value: z.string() })),
  }),
  decoyGrid: z.array(z.array(z.string())),
  interests: z.array(
    z.object({ name: z.string(), barPercent: z.number().min(0).max(100) }),
  ),
  currentQuests: z.array(z.string()),
  roadTo100Apps: z.object({
    percent: z.number().min(0).max(100),
    label: z.string(),
    note: z.string(),
  }),
});

function readJson<T>(rel: string, schema: z.ZodType<T>): T {
  const raw = readFileSync(join(CONTENT_ROOT, rel), "utf8");
  return schema.parse(JSON.parse(raw));
}

export function loadHero() {
  return readJson("hero.json", heroSchema);
}

export function loadSkills() {
  return readJson("skills.json", skillsSchema);
}

export function loadInterests() {
  return readJson("interests.json", interestsSchema);
}

export function loadAllWork(): WorkItem[] {
  const dir = join(CONTENT_ROOT, "work");
  const files = readdirSync(dir).filter(
    (f) => f.endsWith(".json") && !f.startsWith("_"),
  );
  const items = files.map((f) =>
    workItemSchema.parse(JSON.parse(readFileSync(join(dir, f), "utf8"))),
  );
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

export function loadWorkBySlug(slug: string): WorkItem | null {
  if (!slug || slug.includes("..")) return null;
  try {
    const raw = readFileSync(join(CONTENT_ROOT, "work", `${slug}.json`), "utf8");
    return workItemSchema.parse(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function newestWork(limit = 4): WorkItem[] {
  return loadAllWork().slice(0, limit);
}
