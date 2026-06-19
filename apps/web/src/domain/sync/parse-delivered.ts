export type DeliveredEntry = {
  meta: Record<string, string>;
  title: string;
  problem: string;
  shipped: string[];
};

export function parseDelivered(raw: string): DeliveredEntry[] {
  const entries: DeliveredEntry[] = [];
  const chunks = raw.split(/\r?\n(?=---\r?\ndate:)/);

  for (const chunk of chunks) {
    const trimmed = chunk.trim();
    if (!trimmed.startsWith("---")) continue;

    const m = trimmed.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) continue;

    const meta: Record<string, string> = {};
    for (const line of m[1].trim().split(/\r?\n/)) {
      const kv = line.match(/^(\w+):\s*(.+)$/);
      if (kv) meta[kv[1]] = kv[2].trim();
    }

    const body = m[2].trim().split(/\r?\n(?=---\r?\n)/)[0]?.trim() ?? "";
    if (!body.startsWith("## ")) continue;

    const titleMatch = body.match(/^## [^\n—]+ — (.+)$/m);
    const title = titleMatch?.[1]?.trim() ?? meta.artifact ?? "Untitled";

    const problemMatch = body.match(/\*\*Problem:\*\*\s*(.+)/);
    const problem = problemMatch?.[1]?.trim() ?? "";

    const shippedBlock = body.match(/\*\*Shipped:\*\*\s*\n([\s\S]*?)(?=\n\*\*|$)/);
    const shipped = (shippedBlock?.[1] ?? "")
      .split("\n")
      .map((l) => l.replace(/^-\s*/, "").trim())
      .filter(Boolean);

    entries.push({ meta, title, problem, shipped });
  }

  return entries;
}

export function filterPublicProducts(entries: DeliveredEntry[]): DeliveredEntry[] {
  return entries.filter(
    (e) => e.meta.kind === "product" && e.meta.public === "true",
  );
}
