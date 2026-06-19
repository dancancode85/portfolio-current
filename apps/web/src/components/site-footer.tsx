import Link from "next/link";
import { loadHome } from "@/domain/content/load-home";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const { footer } = loadHome();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.left}>{footer.left}</p>
        <nav className={styles.links} aria-label="Footer">
          {footer.links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
