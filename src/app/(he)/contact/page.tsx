import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "he",
  path: "/contact",
  title: "צור קשר",
  description: "יצירת קשר עם שנקר ושות׳: טלפון 03-7408000, דוא״ל Office@ShenkarLaw.co.il, מגדל רוגובין תדהר, דרך מנחם בגין 11, רמת גן.",
});

export default function Page() {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <Contact lang="he" />
      </div>
    </PageShell>
  );
}
