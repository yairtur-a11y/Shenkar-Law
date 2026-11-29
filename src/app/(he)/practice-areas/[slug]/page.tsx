import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PracticeAreaDetail from "@/components/PracticeAreaDetail";
import { PRACTICE_AREAS } from "@/data/content";
import { pageMetadata, summarize } from "@/lib/seo";

export function generateStaticParams() {
  return PRACTICE_AREAS.he.items.map((area) => ({ slug: area.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const area = PRACTICE_AREAS.he.items.find((item) => item.slug === params.slug);
  if (!area) return {};

  return pageMetadata({
    lang: "he",
    path: `/practice-areas/${area.slug}`,
    title: area.name,
    description: summarize(area.desc),
  });
}

export default function Page({ params }: { params: { slug: string } }) {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <PracticeAreaDetail lang="he" slug={params.slug} />
      </div>
    </PageShell>
  );
}
