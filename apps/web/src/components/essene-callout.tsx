import Link from "next/link";
import styles from "./essene-callout.module.css";

type Props = {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
};

export function EsseneCallout({ title, subtitle, cta, href }: Props) {
  return (
    <section className={styles.section} aria-labelledby="essene-callout-title">
      <div className={styles.icon} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h2 id="essene-callout-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.subtitle}>{subtitle}</p>
      <Link href={href} className={styles.cta}>
        {cta}
      </Link>
    </section>
  );
}
