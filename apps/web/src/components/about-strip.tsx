import styles from "./about-strip.module.css";

type Props = {
  kicker: string;
  body: string;
};

export function AboutStrip({ kicker, body }: Props) {
  return (
    <section className={styles.section} aria-labelledby="home-about-title">
      <p className={styles.kicker}>{kicker}</p>
      <p id="home-about-title" className={styles.body}>
        {body}
      </p>
    </section>
  );
}
