import Link from "next/link";
import type { WorkItem } from "@/domain/content/load-content";
import styles from "./work-card.module.css";

type Props = { item: WorkItem };

export function WorkCard({ item }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.canvas}>
        <Link href={`/work/${item.slug}`} className={styles.face}>
          <p className={styles.date}>{item.date}</p>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.excerpt}>{item.excerpt}</p>
        </Link>
        <div className={styles.reveal} aria-hidden="true">
          <div className={styles.shotWrap}>
            {item.screenshot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.screenshot} alt="" className={styles.shot} />
            ) : (
              <div className={styles.shotPlaceholder} />
            )}
          </div>
          <p className={styles.summary}>{item.hoverSummary}</p>
        </div>
      </div>
      <footer className={styles.footer}>
        <ul className={styles.tags} aria-label="Tags">
          {item.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/work/${item.slug}`} className={styles.tag}>
                {tag}
              </Link>
            </li>
          ))}
        </ul>
        <ul className={styles.links}>
          {item.links.map((link) => (
            <li key={link.href}>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ) : (
                <Link href={link.href}>{link.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
