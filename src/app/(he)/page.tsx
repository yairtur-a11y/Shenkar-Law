import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/",
  description: "שנקר ושות׳ – משרד עורכי דין בוטיק המתמחה בדיני תאגידים, מיזוגים ורכישות, הייטק והון סיכון ועסקאות בינלאומיות.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <HomePage lang="he" />
    </PageShell>
  );
}
