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
    lang: "en",
    path: `/team/${member.slug}`,
    title: member.nameEn,
    description: summarize(member.bioEn[0]),
    type: "profile",
    image: member.photo
      ? { url: member.photo, width: 900, height: 1200, alt: member.nameEn }
      : undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <ProfilePage lang="en" slug={slug} />
      </div>
    </PageShell>
  );
}
