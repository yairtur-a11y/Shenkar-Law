import { SITE, UI, type Lang } from "@/data/content";

const CONTENT = {
  he: {
    label: "פרטיות",
    title: "מדיניות פרטיות",
    intro:
      "משרד שנקר ושות׳ (״המשרד״) מכבד את פרטיות המבקרים באתר. מדיניות זו מסבירה איזה מידע נאסף בעת השימוש באתר shenkarlaw.co.il, לאילו מטרות הוא משמש ומהן זכויותיכם.",
    sections: [
      {
        heading: "מידע שאנו אוספים",
        body: [
          "האתר אינו כולל טפסים, הרשמה או אזור אישי, ואינו מבקש מכם למסור פרטים אישיים. האתר אינו משתמש בעוגיות (Cookies) לצורכי פרסום או מעקב.",
        ],
      },
      {
        heading: "נתוני שימוש סטטיסטיים",
        body: [
          "כדי להבין כיצד נעשה שימוש באתר ולשפר אותו, אנו נעזרים בשירות Vercel Web Analytics. השירות אוסף נתונים סטטיסטיים מצטברים בלבד, כגון העמודים שנצפו, סוג הדפדפן והמכשיר והמדינה שממנה בוצעה הגלישה. השירות אינו משתמש בעוגיות ואינו מזהה מבקרים באופן אישי.",
        ],
      },
      {
        heading: "אחסון האתר",
        body: [
          "האתר מאוחסן אצל חברת Vercel Inc., ששרתיה עשויים להימצא מחוץ לישראל. כמו בכל אתר אינטרנט, שרתי האחסון רושמים באופן אוטומטי נתונים טכניים על הגישה לאתר, כגון כתובת IP, מועד הגישה וסוג הדפדפן, לצורכי אבטחה ותפעול. נתונים אלה נשמרים לתקופה מוגבלת.",
        ],
      },
      {
        heading: "פנייה אלינו",
        body: [
          "אם תפנו אלינו בדוא״ל או בטלפון, המידע שתמסרו ישמש לצורך מענה לפנייתכם ולטיפול בה, ויישמר בהתאם לחובות המקצועיות החלות על המשרד, לרבות חובת הסודיות.",
        ],
      },
      {
        heading: "קישורים לשירותים אחרים",
        body: [
          "האתר כולל קישור לשירות Google Maps להצגת כתובת המשרד. השימוש בשירות זה כפוף למדיניות הפרטיות של Google.",
        ],
      },
      {
        heading: "זכויותיכם ופנייה בנושא פרטיות",
        body: [
          "בהתאם לחוק הגנת הפרטיות, התשמ״א-1981, אתם רשאים לעיין במידע עליכם המוחזק אצלנו ולבקש לתקנו או למחקו.",
          `לכל שאלה או בקשה בנושא פרטיות ניתן לפנות אלינו בדוא״ל ${SITE.email} או בטלפון ${SITE.phoneLocal}.`,
        ],
      },
      {
        heading: "שינויים במדיניות",
        body: [
          "המשרד רשאי לעדכן מדיניות זו מעת לעת. הנוסח המעודכן יפורסם בעמוד זה.",
        ],
      },
    ],
    updated: "מדיניות זו עודכנה לאחרונה ביום 6.12.2026.",
  },
  en: {
    label: "Privacy",
    title: "Privacy Policy",
    intro:
      "Shenkar & Co. (the “Firm”) respects the privacy of visitors to this website. This policy explains what information is collected when you use shenkarlaw.co.il, how it is used and what your rights are.",
    sections: [
      {
        heading: "Information We Collect",
        body: [
          "The website has no forms, registration or personal area, and does not ask you to provide personal details. The website does not use cookies for advertising or tracking.",
        ],
      },
      {
        heading: "Usage Statistics",
        body: [
          "To understand how the website is used and to improve it, we use Vercel Web Analytics. This service collects aggregated statistics only, such as the pages viewed, the type of browser and device, and the country from which the website was accessed. It does not use cookies and does not identify individual visitors.",
        ],
      },
      {
        heading: "Website Hosting",
        body: [
          "The website is hosted by Vercel Inc., whose servers may be located outside Israel. As with any website, the hosting servers automatically record technical data about access to the website, such as IP address, time of access and browser type, for security and operational purposes. This data is kept for a limited period.",
        ],
      },
      {
        heading: "Contacting Us",
        body: [
          "If you contact us by email or telephone, the information you provide will be used to respond to and handle your inquiry, and will be kept in accordance with the professional obligations that apply to the Firm, including the duty of confidentiality.",
        ],
      },
      {
        heading: "Links to Other Services",
        body: [
          "The website includes a link to Google Maps to show the Firm’s address. Use of that service is subject to Google’s privacy policy.",
        ],
      },
      {
        heading: "Your Rights and Privacy Inquiries",
        body: [
          "Under the Israeli Protection of Privacy Law, 5741-1981, you may review information about you that we hold and request that it be corrected or deleted.",
          `For any question or request regarding privacy, please contact us at ${SITE.email} or ${SITE.phone}.`,
        ],
      },
      {
        heading: "Changes to This Policy",
        body: [
          "The Firm may update this policy from time to time. The updated version will be published on this page.",
        ],
      },
    ],
    updated: "This privacy policy was last updated on December 6, 2026.",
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

        <p className="body-text text-base" style={justify}>
          {content.intro}
        </p>

        <div className="mt-12 space-y-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 mt-0 font-display text-3xl font-normal text-ivory">
                {section.heading}
              </h2>

              <div className="space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="body-text m-0 text-base" style={justify}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 border-t border-rule pt-8 text-sm text-stone">
          {content.updated}
        </p>
      </div>
    </section>
  );
}
