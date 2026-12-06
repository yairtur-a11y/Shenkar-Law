import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/",
  description: "שנקר ושות׳ – משרד עורכי דין בוטיק המתמחה במיזוגים ורכישות, הון סיכון ודיני תאגידים.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <HomePage lang="he" />
    </PageShell>
  );
}
