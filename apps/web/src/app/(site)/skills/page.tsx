import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SkillsInterests } from "@/components/skills-interests";
import { SkillsProper } from "@/components/skills-proper";
import { loadInterests, loadSkills } from "@/domain/content/load-content";
import styles from "./skills.module.css";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  const skills = loadSkills();
  const interests = loadInterests();

  return (
    <PageShell wide>
      <header className={styles.header}>
        <p className={styles.kicker}>Capabilities</p>
        <h1 className={styles.title}>Skills</h1>
      </header>
      <SkillsProper sections={skills.sections} />
      <SkillsInterests
        forumHud={interests.forumHud}
        decoyGrid={interests.decoyGrid}
        interests={interests.interests}
        currentQuests={interests.currentQuests}
        roadTo100Apps={interests.roadTo100Apps}
      />
    </PageShell>
  );
}
