"use client";

import { useEffect, useState } from "react";
import styles from "./hero-rotator.module.css";

type Props = {
  statements: string[];
  finale: string;
  intervalMs?: number;
};

export function HeroRotator({ statements, finale, intervalMs = 2800 }: Props) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (index >= statements.length) {
      setDone(true);
      return;
    }
    const id = window.setTimeout(() => setIndex((i) => i + 1), intervalMs);
    return () => window.clearTimeout(id);
  }, [index, statements.length, intervalMs, done]);

  const text = done ? finale : statements[index] ?? finale;

  return (
    <section className={styles.hero} aria-live="polite">
      <p className={styles.kicker}>Studio</p>
      <h1 className={styles.headline} key={text}>
        {text}
      </h1>
    </section>
  );
}
