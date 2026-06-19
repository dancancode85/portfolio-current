import Link from "next/link";
import styles from "./back-link.module.css";

type Props = {
  href: string;
  label?: string;
};

export function BackLink({ href, label = "Back" }: Props) {
  return (
    <Link href={href} className={styles.back}>
      ← {label}
    </Link>
  );
}
