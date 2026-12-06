import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProfilePage from "@/components/ProfilePage";
import { TEAM_MEMBERS } from "@/data/team";
import { pageMetadata, summarize } from "@/lib/seo";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);
  if (!member) return {};

  return pageMetadata({
    lang: "he",
    path: `/team/${member.slug}`,
    title: member.nameHe,
    description: summarize(member.bioHe[0]),
    type: "profile",
    image: member.photo
      ? { url: member.photo, width: 900, height: 1200, alt: member.nameHe }
      : undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <ProfilePage lang="he" slug={slug} />
      </div>
    </PageShell>
  );
}
