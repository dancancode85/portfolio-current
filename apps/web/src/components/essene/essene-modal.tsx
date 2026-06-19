"use client";

import { useEffect, useRef } from "react";
import styles from "./essene-page.module.css";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export function EsseneModal({ open, title, onClose, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="essene-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <form method="dialog" className={styles.modalBackdrop} data-testid="essene-modal-backdrop">
        <button type="submit" className={styles.modalBackdropBtn} aria-label="Close dialog" />
      </form>
      <div className={styles.modalPanel}>
        <header className={styles.modalHeader}>
          <h2 id="essene-modal-title" className={styles.modalTitle}>
            {title}
          </h2>
          <button type="button" className={styles.modalClose} onClick={onClose}>
            Close
          </button>
        </header>
        <div className={styles.modalBody}>{children}</div>
      </div>
    </dialog>
  );
}
