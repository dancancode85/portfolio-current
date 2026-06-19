import styles from "./skills-proper.module.css";

type Section = { id: string; title: string; items: string[] };

type Props = { sections: Section[] };

export function SkillsProper({ sections }: Props) {
  return (
    <section className={styles.zone} aria-labelledby="skills-proper-heading">
      <h2 id="skills-proper-heading" className={styles.heading}>
        Proper skills
      </h2>
      <p className={styles.note}>
        Typographic lists only — no fake proficiency bars.
      </p>
      <div className={styles.grid}>
        {sections.map((section) => (
          <article key={section.id} className={styles.section}>
            <h3 className={styles.title}>{section.title}</h3>
            <ul className={styles.list}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
