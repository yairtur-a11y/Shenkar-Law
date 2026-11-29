import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import About from "@/components/About";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/about",
  title: "About",
  description: "Shenkar & Co. is a premier boutique law firm advising on sophisticated corporate and international commercial matters, recognized annually by Dun’s 100.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <About lang="en" />
      </div>
    </PageShell>
  );
}
