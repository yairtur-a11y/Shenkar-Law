import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PracticeAreas from "@/components/PracticeAreas";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/practice-areas",
  title: "Practice Areas",
  description: "Shenkar & Co. practice areas: mergers and acquisitions, high-tech and venture capital, international transactions, corporate and commercial counsel, foreign embassies and real estate.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <PracticeAreas lang="en" />
      </div>
    </PageShell>
  );
}
