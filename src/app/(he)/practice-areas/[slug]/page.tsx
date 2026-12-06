import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PracticeAreaDetail from "@/components/PracticeAreaDetail";
import { PRACTICE_AREAS } from "@/data/content";
import { pageMetadata, summarize } from "@/lib/seo";

export function generateStaticParams() {
  return PRACTICE_AREAS.he.items.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = PRACTICE_AREAS.he.items.find((item) => item.slug === slug);
  if (!area) return {};

  return pageMetadata({
    lang: "he",
    path: `/practice-areas/${area.slug}`,
    title: area.name,
    description: summarize(area.desc),
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <PracticeAreaDetail lang="he" slug={slug} />
      </div>
    </PageShell>
  );
}
