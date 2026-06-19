import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { WorkCard } from "@/components/work-card";
import { loadAllWork } from "@/domain/content/load-content";
import styles from "./work.module.css";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  const items = loadAllWork();

  return (
    <PageShell wide>
      <header className={styles.header}>
        <p className={styles.kicker}>Portfolio</p>
        <h1 className={styles.title}>Work</h1>
        <p className={styles.lead}>
          Regulated middleware, sovereign nodes, and agent harnesses — newest
          first.
        </p>
      </header>
      <div className={styles.grid}>
        {items.map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </div>
    </PageShell>
  );
}
