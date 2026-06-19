import type { Metadata } from "next";
import { AboutBento } from "@/components/about-bento";
import { BackLink } from "@/components/back-link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell wide>
      <BackLink href="/" label="Home" />
      <AboutBento />
    </PageShell>
  );
}
