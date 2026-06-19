import type { Metadata } from "next";
import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin-logout-button";
import { loadAllWork } from "@/domain/content/load-content";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const work = loadAllWork();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>Private</p>
          <h1 className={styles.title}>Studio admin</h1>
        </div>
        <AdminLogoutButton />
      </header>

      <section className={styles.panel}>
        <h2 className={styles.sectionTitle}>Work ({work.length})</h2>
        <ul className={styles.list}>
          {work.map((item) => (
            <li key={item.slug} className={styles.row}>
              <Link href={`/work/${item.slug}`} className={styles.link}>
                {item.title}
              </Link>
              <span className={styles.meta}>{item.date}</span>
              {item.syncLock && (
                <span className={styles.badge}>locked</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.panel}>
        <h2 className={styles.sectionTitle}>Sync</h2>
        <p className={styles.note}>
          Run from repo root to merge DELIVERED.md into{" "}
          <code>content/work/</code>:
        </p>
        <pre className={styles.code}>npm run portfolio:sync -- --dry-run</pre>
        <pre className={styles.code}>npm run portfolio:sync</pre>
      </section>

      <p className={styles.back}>
        <Link href="/">← Public site</Link>
      </p>
    </div>
  );
}
