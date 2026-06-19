import Link from "next/link";
import styles from "./feature-pair.module.css";

type Feature = {
  kicker: string;
  title: string;
  cta: string;
  href: string;
  icon: "book" | "megaphone";
};

type Props = {
  writing: Feature;
  ranting: Feature;
};

export function FeaturePair({ writing, ranting }: Props) {
  return (
    <section className={styles.grid} aria-label="Writing and ranting">
      <FeatureCard {...writing} />
      <FeatureCard {...ranting} />
    </section>
  );
}

function FeatureCard({ kicker, title, cta, href, icon }: Feature) {
  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <p className={styles.kicker}>{kicker}</p>
        <h2 className={styles.title}>{title}</h2>
        <Link href={href} className={styles.cta}>
          {cta} →
        </Link>
      </div>
      <span
        className={icon === "book" ? styles.iconBook : styles.iconMegaphone}
        aria-hidden="true"
      />
    </article>
  );
}
