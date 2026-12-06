import type { Metadata } from "next";
import type { Lang } from "@/data/content";

// The live site is served from www (the bare domain redirects there),
// so every canonical URL, hreflang link and sitemap entry uses it.
export const SITE_URL = "https://www.shenkarlaw.co.il";

export const SITE_NAME: Record<Lang, string> = {
  he: "שנקר ושות׳",
  en: "Shenkar & Co.",
};

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 1200,
  alt: "Shenkar & Co. Law Offices",
};

type OgImage = { url: string; width: number; height: number; alt: string };

/** Shorten long copy to a search-result friendly length on a word boundary. */
export function summarize(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/**
 * Metadata for one page. `path` is the Hebrew path (e.g. "/about");
 * the English twin is the same path under /en.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  type = "website",
  image = OG_IMAGE,
}: {
  lang: Lang;
  path: string;
  title?: string;
  description: string;
  type?: "website" | "profile";
  /** Link-preview image; defaults to the firm logo. Profile pages pass the person's photo. */
  image?: OgImage;
}): Metadata {
  const hePath = path === "/" ? "" : path;
  const heUrl = `${SITE_URL}${hePath || "/"}`;
  const enUrl = `${SITE_URL}/en${hePath}`;
  const url = lang === "he" ? heUrl : enUrl;
  const fullTitle = title
    ? `${title} | ${SITE_NAME[lang]}`
    : lang === "he"
      ? "שנקר ושות׳ | משרד עורכי דין"
      : "Shenkar & Co. | Law Firm";

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: { he: heUrl, en: enUrl, "x-default": heUrl },
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME[lang],
      title: fullTitle,
      description,
      images: [image],
      locale: lang === "he" ? "he_IL" : "en_US",
      alternateLocale: lang === "he" ? "en_US" : "he_IL",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

export const SITE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon-180.png",
  },
};
