import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import About from "@/components/About";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/about",
  title: "אודות",
  description: "שנקר ושות׳ הוא משרד עורכי דין בוטיק מוביל המתמחה בעניינים תאגידיים ומסחריים בינלאומיים מורכבים, ומדורג מדי שנה ב-Dun’s 100.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <About lang="he" />
      </div>
    </PageShell>
  );
}
