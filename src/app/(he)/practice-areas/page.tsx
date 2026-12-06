import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PracticeAreas from "@/components/PracticeAreas";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/practice-areas",
  title: "תחומי עיסוק",
  description: "תחומי העיסוק של שנקר ושות׳: מיזוגים ורכישות, הייטק והון סיכון, עסקאות חוצות גבולות, מסחרי וליווי שוטף, שגרירויות זרות ונדל״ן.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <PracticeAreas lang="he" />
      </div>
    </PageShell>
  );
}
