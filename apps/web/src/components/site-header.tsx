import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import styles from "./site-header.module.css";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/skills", label: "Skills" },
  { href: "/essene", label: "Essene" },
  { href: "/writing", label: "Writing" },
  { href: "/ranting", label: "Ranting" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>Essene Studio</span>
          <span className={styles.logoBy}>· by Dan</span>
        </Link>
        <nav className={styles.nav} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
