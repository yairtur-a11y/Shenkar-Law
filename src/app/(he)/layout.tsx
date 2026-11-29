import type { Metadata } from "next";
import "../globals.css";
import { fontClassName } from "@/lib/fonts";
import { SITE_METADATA, pageMetadata } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import StructuredData from "@/components/StructuredData";

// Root layout for the Hebrew site (everything outside /en).
export const metadata: Metadata = {
  ...SITE_METADATA,
  ...pageMetadata({
    lang: "he",
    path: "/",
    description:
      "שנקר ושות׳ – משרד עורכי דין בוטיק המתמחה בדיני תאגידים, מיזוגים ורכישות, הייטק והון סיכון ועסקאות בינלאומיות.",
  }),
};

export default function HebrewRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={fontClassName}>
      <body>
        {children}
        <StructuredData lang="he" />
        <Analytics />
      </body>
    </html>
  );
}
