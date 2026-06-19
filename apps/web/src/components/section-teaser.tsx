import Link from "next/link";
import styles from "./section-teaser.module.css";

type Props = {
  kicker: string;
  title: string;
  excerpt: string;
  href: string;
  cta?: string;
};

export function SectionTeaser({
  kicker,
  title,
  excerpt,
  href,
  cta = "Read more",
}: Props) {
  return (
    <article className={styles.teaser}>
      <p className={styles.kicker}>{kicker}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.excerpt}>{excerpt}</p>
      <Link href={href} className={styles.cta}>
        {cta} →
      </Link>
    </article>
  );
}
