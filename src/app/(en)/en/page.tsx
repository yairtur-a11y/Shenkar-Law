import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/",
  description: "Shenkar & Co. is a boutique law firm specializing in corporate law, mergers and acquisitions, high-tech and venture capital, and international transactions.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <HomePage lang="en" />
    </PageShell>
  );
}
