import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TeamGrid from "@/components/TeamGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/team",
  title: "Team",
  description: "Meet the lawyers of Shenkar & Co. – experienced in mergers and acquisitions, venture capital, international transactions and ongoing commercial counsel.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <TeamGrid lang="en" />
      </div>
    </PageShell>
  );
}
