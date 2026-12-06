import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PrivacyPage from "@/components/PrivacyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/privacy",
  title: "Privacy Policy",
  description: "The privacy policy of the Shenkar & Co. website: what information is collected, how it is used and your rights.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <PrivacyPage lang="en" />
      </div>
    </PageShell>
  );
}
