import type { EsseneIterationCard } from "@/domain/content/load-essene";
import styles from "./essene-page.module.css";

type Props = {
  title: string;
  subtitle?: string;
  cards: EsseneIterationCard[];
  onOpenModal: (modalId: string) => void;
};

export function EsseneIteration({
  title,
  subtitle,
  cards,
  onOpenModal,
}: Props) {
  return (
    <section className={styles.iterSection} aria-labelledby="essene-iter-title">
      <h2 id="essene-iter-title" className={styles.sectionTitle}>
        {title}
      </h2>
      {subtitle ? <p className={styles.iterSubtitle}>{subtitle}</p> : null}
      <ul className={styles.iterList}>
        {cards.map((card) => (
          <li key={card.modalId}>
            <article className={styles.iterCard}>
              <h3 className={styles.iterCardTitle}>{card.title}</h3>
              <p className={styles.iterSummary}>{card.summary}</p>
              <button
                type="button"
                className={styles.textBtn}
                onClick={() => onOpenModal(card.modalId)}
              >
                Read how it emerged
              </button>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
