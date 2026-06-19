"use client";

import { useRouter } from "next/navigation";
import styles from "./admin-logout-button.module.css";

export function AdminLogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button type="button" className={styles.button} onClick={logout}>
      Sign out
    </button>
  );
}
