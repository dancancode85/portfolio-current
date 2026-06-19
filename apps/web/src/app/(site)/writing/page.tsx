import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import prose from "../prose.module.css";
import styles from "./writing.module.css";

export const metadata: Metadata = { title: "Writing" };

const POSTS = [
  {
    title: "Digital links without re-keying",
    date: "2026-02-10",
    excerpt: "Why append-only audit trails matter for MTD submissions.",
  },
  {
    title: "Repo-first beats chat-first",
    date: "2026-01-22",
    excerpt: "Agent harness design notes from the Essene control tower.",
  },
  {
    title: "Editorial UI for regulated apps",
    date: "2025-12-05",
    excerpt: "Typography, restraint, and the case against skill bars.",
  },
];

export default function WritingPage() {
  return (
    <PageShell>
      <article className={prose.prose}>
        <p className={prose.kicker}>Essays</p>
        <h1>Writing</h1>
        <p>Long-form notes on craft, compliance, and agentic development.</p>
      </article>
      <ul className={styles.list}>
        {POSTS.map((post) => (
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
