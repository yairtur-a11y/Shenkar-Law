import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import AccessibilityPage from "@/components/AccessibilityPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/accessibility",
  title: "הצהרת נגישות",
  description: "הצהרת הנגישות של אתר שנקר ושות׳ ופרטי הפנייה לרכז הנגישות.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <AccessibilityPage lang="he" />
      </div>
    </PageShell>
  );
}
