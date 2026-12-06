import { SITE, UI, type Lang } from "@/data/content";

const CONTENT = {
  he: {
    label: "פרטיות",
    title: "מדיניות פרטיות",
    body: [
      "משרד שנקר ושות׳ מכבד את פרטיות המבקרים באתר. האתר אינו כולל טפסים או הרשמה, אינו מבקש מכם למסור פרטים אישיים ואינו משתמש בעוגיות (Cookies) לצורכי פרסום או מעקב. האתר מאוחסן אצל ספק צד שלישי, ששרתיו עשויים להימצא מחוץ לישראל, ונעזר בשירות סטטיסטיקה של אותו ספק. השירות אוסף נתוני שימוש מצטברים בלבד, כגון העמודים שנצפו, סוג הדפדפן והמכשיר והמדינה, ואינו מזהה מבקרים באופן אישי. כמקובל, שרתי האחסון רושמים נתונים טכניים כגון כתובת IP ומועד הגישה, לצורכי אבטחה ותפעול ולתקופה מוגבלת.",
      `מידע שתמסרו לנו בפנייה בדוא״ל או בטלפון ישמש למענה לפנייתכם, ויישמר בהתאם לחובות המקצועיות החלות על המשרד, לרבות חובת הסודיות. בהתאם לחוק הגנת הפרטיות, התשמ״א-1981, אתם רשאים לעיין במידע עליכם המוחזק אצלנו ולבקש לתקנו או למחקו, בפנייה אלינו בדוא״ל ${SITE.email} או בטלפון ${SITE.phoneLocal}. המשרד רשאי לעדכן מדיניות זו מעת לעת.`,
    ],
    updated: "עודכן לאחרונה ביום 6.12.2026.",
  },
  en: {
    label: "Privacy",
    title: "Privacy Policy",
    body: [
      "Shenkar & Co. respects the privacy of visitors to this website. The website has no forms or registration, does not ask you to provide personal details and does not use cookies for advertising or tracking. The website is hosted by a third-party provider, whose servers may be located outside Israel, and uses that provider’s statistics service. This service collects aggregated usage data only, such as the pages viewed, browser and device type and country, and does not identify individual visitors. As is customary, the hosting servers record technical data such as IP address and time of access, for security and operational purposes and for a limited period.",
      `Information you provide when contacting us by email or telephone will be used to respond to your inquiry, and will be kept in accordance with the professional obligations that apply to the Firm, including the duty of confidentiality. Under the Israeli Protection of Privacy Law, 5741-1981, you may review information about you that we hold and request that it be corrected or deleted by contacting us at ${SITE.email} or ${SITE.phone}. The Firm may update this policy from time to time.`,
    ],
    updated: "Last updated on December 6, 2026.",
  },
};

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  const content = CONTENT[lang];
  const justify = {
    textAlign: "justify" as const,
    textAlignLast: (lang === "he" ? "right" : "left") as "right" | "left",
  };

  return (
    <section className="bg-navy py-32" dir={ui.dir}>
      <div className="narrow">
        <p className="eyebrow">{content.label}</p>
        <h1 className="display-title">{content.title}</h1>
        <div className="gold-rule mb-12 mt-6" />

        <div className="space-y-6">
          {content.body.map((paragraph) => (
            <p key={paragraph} className="body-text m-0 text-base" style={justify}>
              {paragraph}
            </p>
          ))}
        </div>

        <p className="mt-12 border-t border-rule pt-8 text-sm text-stone">
          {content.updated}
        </p>
      </div>
    </section>
  );
}
