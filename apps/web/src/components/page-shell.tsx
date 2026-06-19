import styles from "./page-shell.module.css";

type Props = {
  children: React.ReactNode;
  wide?: boolean;
};

export function PageShell({ children, wide }: Props) {
  return (
    <main className={wide ? styles.wide : styles.main}>{children}</main>
  );
}
