import type { EsseneModal as EsseneModalContent } from "@/domain/content/load-essene";
import styles from "./essene-page.module.css";

type Props = {
  modal: EsseneModalContent;
};

export function EsseneModalBody({ modal }: Props) {
  return (
    <>
      {modal.tagline ? <p className={styles.modalTagline}>{modal.tagline}</p> : null}
      {modal.loreRows?.length ? (
        <dl className={styles.loreTable}>
          {modal.loreRows.map((row) => (
            <div key={row.idea} className={styles.loreItem}>
              <dt>{row.idea}</dt>
              <dd>{row.meaning}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {modal.paragraphs.map((para) => (
        <p key={para.slice(0, 40)} className={styles.modalPara}>
          {para}
        </p>
      ))}
    </>
  );
}
