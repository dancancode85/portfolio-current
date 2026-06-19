"use client";

import { useCallback, useState } from "react";
import type { EsseneContent } from "@/domain/content/load-essene";
import { EsseneFeatureGrid } from "./essene-feature-grid";
import { EsseneIteration } from "./essene-iteration";
import { EsseneMetricsStack } from "./essene-metrics-stack";
import { EsseneModalBody } from "./essene-modal-body";
import { EsseneModal } from "./essene-modal";
import styles from "./essene-page.module.css";

type Props = {
  content: EsseneContent;
};

export function EssenePageClient({ content }: Props) {
  const [openModalId, setOpenModalId] = useState<string | null>(null);
  const openModal = useCallback((id: string) => setOpenModalId(id), []);
  const closeModal = useCallback(() => setOpenModalId(null), []);

  const activeModal = openModalId ? content.modals[openModalId] : null;

  return (
    <>
      <div className={styles.loreHeader}>
        <p className={styles.loreTeaser}>{content.lore.teaser}</p>
        <button
          type="button"
          className={styles.textBtn}
          onClick={() => openModal(content.lore.modalId)}
        >
          {content.lore.cta}
        </button>
      </div>

      <EsseneMetricsStack
        stacks={content.stacks}
        disclaimer={content.metricsDisclaimer}
        methodologyCta={content.methodologyCta}
        onMethodologyClick={() => openModal(content.methodologyModalId)}
      />

      <EsseneFeatureGrid features={content.features} onOpenModal={openModal} />

      <EsseneIteration
        title={content.iteration.title}
        subtitle={content.iteration.subtitle}
        cards={content.iteration.cards}
        onOpenModal={openModal}
      />

      {activeModal ? (
        <EsseneModal open title={activeModal.title} onClose={closeModal}>
          <EsseneModalBody modal={activeModal} />
        </EsseneModal>
      ) : null}
    </>
  );
}
