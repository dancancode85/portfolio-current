"use client";

import { useEffect, useRef, useState } from "react";
import type { MetricStack } from "@/domain/content/load-essene";
import styles from "./essene-page.module.css";

type Props = {
  stacks: MetricStack[];
  disclaimer: string;
  methodologyCta: string;
  onMethodologyClick: () => void;
};

function formatValue(value: number, key: string): string {
  if (key.includes("tokens")) return value.toLocaleString("en-GB");
  return String(value);
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function useCountUp(target: number, active: boolean, reduced: boolean): number {
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced || !active) {
      setValue(target);
      return;
    }
    setValue(0);
    const duration = 600;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, reduced]);
  return value;
}

function StackRow({
  stack,
  active,
  reduced,
}: {
  stack: MetricStack;
  active: boolean;
  reduced: boolean;
}) {
  const display = useCountUp(stack.value, active, reduced);
  const pct = stack.maxValue > 0 ? (stack.value / stack.maxValue) * 100 : 0;
  return (
    <div className={styles.stackRow}>
      <div className={styles.stackMeta}>
        <span className={styles.stackEmoji} aria-hidden="true">
          {stack.emoji}
        </span>
        <span className={styles.stackLabel}>{stack.label}</span>
        <span className={styles.stackValue}>
          {formatValue(display, stack.metricKey)}
        </span>
      </div>
      <div className={styles.stackTrack} aria-hidden="true">
        <div
          className={styles.stackFill}
          style={{ width: active || reduced ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function EsseneMetricsStack({
  stacks,
  disclaimer,
  methodologyCta,
  onMethodologyClick,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.stacks} aria-label="Savings stacks">
      {stacks.map((stack) => (
        <StackRow key={stack.metricKey} stack={stack} active={active} reduced={reduced} />
      ))}
      <footer className={styles.stacksFooter}>
        <p>{disclaimer}</p>
        <button type="button" className={styles.textBtn} onClick={onMethodologyClick}>
          {methodologyCta}
        </button>
      </footer>
    </section>
  );
}
