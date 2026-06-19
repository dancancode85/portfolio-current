import Link from "next/link";
import styles from "./about-bento.module.css";

const FOCUS = [
  { title: "Regulated middleware", body: "MTD pipelines, append-only audit, London residency." },
  { title: "Sovereign nodes", body: "Offline-first mesh ledgers on Raspberry Pi." },
  { title: "Agent harness", body: "Essene control tower — repo-first, 300-line cap." },
  { title: "Editorial UI", body: "Typography-led interfaces that read like prose." },
];

export function AboutBento() {
  return (
    <div className={styles.grid}>
      <article className={`${styles.cell} ${styles.hero}`}>
        <div className={styles.heroCanvas}>
          <div className={styles.heroFace}>
            <p className={styles.kicker}>Studio principal</p>
            <h1 className={styles.heroTitle}>About Dan</h1>
            <p className={styles.heroLead}>
              I build compliance middleware, sovereign offline nodes, and
              editorial interfaces — always test-first, always documented.
            </p>
            <p className={styles.heroBody}>
              Based in London. Full-time carer. I optimise for small diffs,
              clear prose in code, and harnesses that let agents ship without
              heroics.
            </p>
          </div>
          <div className={styles.heroReveal} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about/studio-placeholder.svg"
              alt=""
              className={styles.heroShot}
            />
            <p className={styles.heroCaption}>
              Studio desk — placeholder until art-directed photography ships.
            </p>
          </div>
        </div>
      </article>

      {FOCUS.map((item) => (
        <article key={item.title} className={`${styles.cell} ${styles.focus}`}>
          <h2 className={styles.focusTitle}>{item.title}</h2>
          <p className={styles.focusBody}>{item.body}</p>
        </article>
      ))}

      <article className={`${styles.cell} ${styles.stat}`}>
        <p className={styles.statLabel}>Shipped products</p>
        <p className={styles.statValue}>4+</p>
        <p className={styles.statNote}>Road to 100 at 4%</p>
      </article>

      <article className={`${styles.cell} ${styles.wide}`}>
        <p className={styles.kicker}>Harness</p>
        <h2 className={styles.wideTitle}>The Essene method</h2>
        <p className={styles.wideBody}>
          Every build runs through loops, handoffs, and failing tests first.
          Agents read files — not chat history.
        </p>
        <Link href="/essene" className={styles.wideLink}>
          Read about Essene →
        </Link>
      </article>
    </div>
  );
}
