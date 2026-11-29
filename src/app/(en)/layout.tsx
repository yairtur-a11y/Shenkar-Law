import type { Metadata } from "next";
import "../globals.css";
import { fontClassName } from "@/lib/fonts";
import { SITE_METADATA, pageMetadata } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import StructuredData from "@/components/StructuredData";

// Root layout for the English site (/en and below).
export const metadata: Metadata = {
  ...SITE_METADATA,
  ...pageMetadata({
    lang: "en",
    path: "/",
    description:
      "Shenkar & Co. is a boutique law firm specializing in corporate law, mergers and acquisitions, high-tech and venture capital, and international transactions.",
  }),
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontClassName}>
      <body>
        {children}
        <StructuredData lang="en" />
        <Analytics />
      </body>
    </html>
  );
}
