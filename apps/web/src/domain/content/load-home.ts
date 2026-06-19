import { readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const CONTENT_ROOT = join(process.cwd(), "../../content");

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  external: z.boolean().optional(),
});

const featureSchema = z.object({
  kicker: z.string().min(1),
  title: z.string().min(1),
  cta: z.string().min(1),
  href: z.string().min(1),
  icon: z.enum(["book", "megaphone"]),
});

const homeSchema = z.object({
  quote: z.string().min(1),
  workKicker: z.string().min(1),
  essene: z.object({
    title: z.string().min(1),
    subtitle: z.string().min(1),
    cta: z.string().min(1),
    href: z.string().min(1),
  }),
  writing: featureSchema,
  ranting: featureSchema,
  about: z.object({
    kicker: z.string().min(1),
    body: z.string().min(1),
  }),
  footer: z.object({
    left: z.string().min(1),
    links: z.array(linkSchema).min(1),
  }),
});

export type HomeContent = z.infer<typeof homeSchema>;

export function loadHome(): HomeContent {
  const raw = readFileSync(join(CONTENT_ROOT, "home.json"), "utf8");
  return homeSchema.parse(JSON.parse(raw));
}
