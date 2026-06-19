import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { PageShell } from "@/components/page-shell";
import { loadAllWork, loadWorkBySlug } from "@/domain/content/load-content";
import styles from "./detail.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return loadAllWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = loadWorkBySlug(slug);
  if (!item) return { title: "Not found" };
  return { title: item.title, description: item.excerpt };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = loadWorkBySlug(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <BackLink href="/work" label="All work" />
      <article className={styles.article}>
        <p className={styles.date}>{item.date}</p>
        <h1 className={styles.title}>{item.title}</h1>
        <ul className={styles.tags}>
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className={styles.excerpt}>{item.excerpt}</p>
        <p className={styles.summary}>{item.hoverSummary}</p>
        {item.screenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.screenshot} alt="" className={styles.shot} />
        )}
        <ul className={styles.links}>
          {item.links.map((link) => (
            <li key={link.href}>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ) : (
                <Link href={link.href}>{link.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </article>
    </PageShell>
  );
}
