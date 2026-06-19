import styles from "./skills-interests.module.css";

type Interest = { name: string; barPercent: number };
type ForumHud = {
  label: string;
  stats: { key: string; value: string }[];
};
type Road = { percent: number; label: string; note: string };

type Props = {
  forumHud: ForumHud;
  decoyGrid: string[][];
  interests: Interest[];
  currentQuests: string[];
  roadTo100Apps: Road;
};

export function SkillsInterests({
  forumHud,
  decoyGrid,
  interests,
  currentQuests,
  roadTo100Apps,
}: Props) {
  return (
    <section className={styles.zone} aria-labelledby="skills-interests-heading">
      <h2 id="skills-interests-heading" className={styles.heading}>
        Interests
      </h2>
      <p className={styles.sub}>
        Forum HUD, decoy grid, and joke bars — not for recruiters.
      </p>

      <div className={styles.hud} role="group" aria-label={forumHud.label}>
        <p className={styles.hudLabel}>{forumHud.label}</p>
        <dl className={styles.hudStats}>
          {forumHud.stats.map((s) => (
            <div key={s.key} className={styles.hudRow}>
              <dt>{s.key}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.decoy} aria-hidden="true">
        {decoyGrid.map((row, ri) => (
          <div key={ri} className={styles.decoyRow}>
            {row.map((cell, ci) => (
              <span
                key={`${ri}-${ci}`}
                className={cell === "★" ? styles.star : styles.cell}
              >
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>

      <ul className={styles.interestList}>
        {interests.map((item) => (
          <li key={item.name} className={styles.interestRow}>
            <span className={styles.interestName}>{item.name}</span>
            <span className={styles.barTrack}>
              <span
                className={styles.barFill}
                style={{ width: `${item.barPercent}%` }}
              />
            </span>
            <span className={styles.barLabel}>{item.barPercent}%</span>
          </li>
        ))}
      </ul>

      <div className={styles.quests}>
        <h3 className={styles.blockTitle}>Current quests</h3>
        <ul>
          {currentQuests.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>

      <div className={styles.road}>
        <div className={styles.roadHeader}>
          <h3 className={styles.blockTitle}>{roadTo100Apps.label}</h3>
          <span className={styles.roadPct}>{roadTo100Apps.percent}%</span>
        </div>
        <div className={styles.roadTrack}>
          <span
            className={styles.roadFill}
            style={{ width: `${roadTo100Apps.percent}%` }}
          />
        </div>
        <p className={styles.roadNote}>{roadTo100Apps.note}</p>
      </div>
    </section>
  );
}
