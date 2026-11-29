import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PracticeAreaDetail from "@/components/PracticeAreaDetail";
import { PRACTICE_AREAS } from "@/data/content";
import { pageMetadata, summarize } from "@/lib/seo";

export function generateStaticParams() {
  return PRACTICE_AREAS.en.items.map((area) => ({ slug: area.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const area = PRACTICE_AREAS.en.items.find((item) => item.slug === params.slug);
  if (!area) return {};

  return pageMetadata({
    lang: "en",
    path: `/practice-areas/${area.slug}`,
    title: area.name,
    description: summarize(area.desc),
  });
}

export default function Page({ params }: { params: { slug: string } }) {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <PracticeAreaDetail lang="en" slug={params.slug} />
      </div>
    </PageShell>
  );
}
