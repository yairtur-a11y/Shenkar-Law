import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import AccessibilityPage from "@/components/AccessibilityPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  path: "/accessibility",
  title: "Accessibility Statement",
  description: "The accessibility statement of the Shenkar & Co. website and how to reach our accessibility coordinator.",
});

export default function Page() {
  return (
    <PageShell lang="en">
      <div className="pt-[72px]">
        <AccessibilityPage lang="en" />
      </div>
    </PageShell>
  );
}
