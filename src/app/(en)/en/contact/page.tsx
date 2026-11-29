import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/contact",
  title: "Contact",
  description: "Contact Shenkar & Co.: +972-3-7408000, Office@ShenkarLaw.co.il, Rogovin Tidhar Tower, 11 Menachem Begin Rd., Ramat Gan.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <Contact lang="en" />
      </div>
    </PageShell>
  );
}
