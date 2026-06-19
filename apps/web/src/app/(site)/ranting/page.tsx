import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { PageShell } from "@/components/page-shell";
import prose from "../prose.module.css";
import styles from "../writing/writing.module.css";

export const metadata: Metadata = { title: "Ranting" };

const RANTS = [
  {
    title: "Digital link is a reconcile problem",
    date: "2026-02-01",
    excerpt:
      "HMRC does not care about your CSV export button. They care whether the number in the box can be traced to a source row without manual re-keying.",
  },
  {
    title: "Stop calling it AI when you mean autocomplete",
    date: "2026-01-10",
    excerpt:
      "If the model cannot cite the file and line that justified the output, it is not a digital link — it is a liability.",
  },
];

export default function RantingPage() {
  return (
    <PageShell>
      <BackLink href="/" label="Home" />
      <article className={prose.prose}>
        <p className={prose.kicker}>Ranting</p>
        <h1>Ranting</h1>
        <p>Shorter, sharper notes — compliance hot takes without the essay padding.</p>
      </article>
      <ul className={styles.list}>
        {RANTS.map((post) => (
          <li key={post.title} className={styles.item}>
            <p className={styles.date}>{post.date}</p>
            <h2 className={styles.postTitle}>{post.title}</h2>
            <p className={styles.postExcerpt}>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
