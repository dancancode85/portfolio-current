import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { EssenePageClient } from "@/components/essene/essene-page-client";
import styles from "@/components/essene/essene-page.module.css";
import { PageShell } from "@/components/page-shell";
import { loadEssene } from "@/domain/content/load-essene";

export const metadata: Metadata = { title: "Essene" };

export default function EssenePage() {
  const content = loadEssene();

  return (
    <PageShell wide>
      <BackLink href="/" label="Home" />
      <article className={styles.page}>
        <p className={styles.kicker}>{content.kicker}</p>
        <h1 className={styles.headline}>{content.headline}</h1>
        <p className={styles.mission}>{content.mission}</p>
        <EssenePageClient content={content} />
      </article>
    </PageShell>
  );
}
