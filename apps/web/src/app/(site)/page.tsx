import Link from "next/link";
import { AboutStrip } from "@/components/about-strip";
import { EsseneCallout } from "@/components/essene-callout";
import { FeaturePair } from "@/components/feature-pair";
import { HeroRotator } from "@/components/hero-rotator";
import { PageShell } from "@/components/page-shell";
import { WorkCard } from "@/components/work-card";
import { loadHero, newestWork } from "@/domain/content/load-content";
import { loadHome } from "@/domain/content/load-home";
import styles from "./page.module.css";

export default function HomePage() {
  const hero = loadHero();
  const home = loadHome();
  const work = newestWork(4);

  return (
    <PageShell wide>
      <HeroRotator statements={hero.statements} finale={hero.finale} />
      <blockquote className={styles.quote}>
        <p>{home.quote}</p>
      </blockquote>

      <section className={styles.workSection} aria-labelledby="work-heading">
        <div className={styles.workHeader}>
          <p id="work-heading" className={styles.workKicker}>
            {home.workKicker}
          </p>
          <Link href="/work" className={styles.viewAll}>
            View all →
          </Link>
        </div>
        <div className={styles.workGrid}>
          {work.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <EsseneCallout
        title={home.essene.title}
        subtitle={home.essene.subtitle}
        cta={home.essene.cta}
        href={home.essene.href}
      />

      <FeaturePair writing={home.writing} ranting={home.ranting} />

      <AboutStrip kicker={home.about.kicker} body={home.about.body} />
    </PageShell>
  );
}
