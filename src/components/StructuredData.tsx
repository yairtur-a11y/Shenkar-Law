import { PRACTICE_AREAS, SITE, type Lang } from "@/data/content";
import { TEAM_MEMBERS } from "@/data/team";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// schema.org description of the firm, read by Google for rich results and
// the business panel. It is data only (not executed), rendered once per page.
export default function StructuredData({ lang }: { lang: Lang }) {
  const prefix = lang === "he" ? "" : "/en";

  const data = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${SITE_URL}/#firm`,
    name: SITE_NAME[lang],
    alternateName: SITE_NAME[lang === "he" ? "en" : "he"],
    url: `${SITE_URL}${prefix || "/"}`,
    logo: `${SITE_URL}/icon-192.png`,
    image: `${SITE_URL}/og-image.png`,
    telephone: SITE.phone,
    faxNumber: SITE.fax,
    email: SITE.email,
    inLanguage: lang,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        lang === "he"
          ? "דרך מנחם בגין 11, מגדל רוגובין תדהר, קומה 12"
          : "11 Menachem Begin Rd., Rogovin Tidhar Tower, 12th floor",
      addressLocality: lang === "he" ? "רמת גן" : "Ramat Gan",
      postalCode: "5268104",
      addressCountry: "IL",
    },
    // Sunday–Thursday 08:00–20:00; closed Friday and Saturday
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    areaServed: { "@type": "Country", name: "Israel" },
    knowsAbout: PRACTICE_AREAS[lang].items.map((area) => area.name),
    employee: TEAM_MEMBERS.map((member) => ({
      "@type": "Person",
      name: lang === "he" ? member.nameHe : member.nameEn,
      jobTitle: lang === "he" ? member.titleHe : member.titleEn,
      url: `${SITE_URL}${prefix}/team/${member.slug}`,
      email: member.email,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values come from our own data
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
