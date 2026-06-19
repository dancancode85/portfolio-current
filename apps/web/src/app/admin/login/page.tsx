import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin-login-form";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className={styles.wrap}>
      <Suspense>
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
