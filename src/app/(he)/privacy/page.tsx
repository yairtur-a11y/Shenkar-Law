import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PrivacyPage from "@/components/PrivacyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/privacy",
  title: "מדיניות פרטיות",
  description: "מדיניות הפרטיות של אתר שנקר ושות׳: איזה מידע נאסף באתר, לאילו מטרות ומהן זכויותיכם.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <PrivacyPage lang="he" />
      </div>
    </PageShell>
  );
}
