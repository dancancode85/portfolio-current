import type { EsseneFeature } from "@/domain/content/load-essene";
import styles from "./essene-page.module.css";

type Props = {
  features: EsseneFeature[];
  onOpenModal: (modalId: string) => void;
};

export function EsseneFeatureGrid({ features, onOpenModal }: Props) {
  return (
    <section className={styles.featureSection} aria-labelledby="essene-features-title">
      <h2 id="essene-features-title" className={styles.sectionTitle}>
        Core features
      </h2>
      <ul className={styles.featureGrid}>
        {features.map((feature) => (
          <li key={feature.modalId}>
            <button
              type="button"
              className={styles.featureTile}
              onClick={() => onOpenModal(feature.modalId)}
              aria-label={`${feature.title} — learn more`}
            >
              <span className={styles.featureEmoji} aria-hidden="true">
                {feature.emoji}
              </span>
              <span className={styles.featureTitle}>{feature.title}</span>
              <span className={styles.featureCaption}>{feature.caption}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
