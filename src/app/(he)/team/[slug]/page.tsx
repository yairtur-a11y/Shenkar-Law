import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProfilePage from "@/components/ProfilePage";
import { TEAM_MEMBERS } from "@/data/team";
import { pageMetadata, summarize } from "@/lib/seo";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const member = TEAM_MEMBERS.find((m) => m.slug === params.slug);
  if (!member) return {};

  return pageMetadata({
    lang: "he",
    path: `/team/${member.slug}`,
    title: member.nameHe,
    description: summarize(member.bioHe[0]),
    type: "profile",
  });
}

export default function Page({ params }: { params: { slug: string } }) {
  return (
    <PageShell lang="he">
      <div className="pt-[72px]">
        <ProfilePage lang="he" slug={params.slug} />
      </div>
    </PageShell>
  );
}
