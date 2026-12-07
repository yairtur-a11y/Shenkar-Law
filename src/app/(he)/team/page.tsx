import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TeamGrid from "@/components/TeamGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/team",
  title: "צוות",
  description: "צוות עורכי הדין של שנקר ושות׳ – ניסיון בעסקאות מיזוגים ורכישות, הון סיכון, עסקאות מסחריות בינלאומיות וליווי מסחרי שוטף.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <TeamGrid lang="he" />
      </div>
    </PageShell>
  );
}
