export type Lang = "he" | "en";

export const SITE = {
  domain: "https://www.shenkarlaw.co.il",
  email: "Office@ShenkarLaw.co.il",
  phone: "+972-3-7408000",
  fax: "+972-3-5474940",
  // How the numbers are written on the Hebrew pages (links still dial the international form)
  phoneLocal: "03-7408000",
  faxLocal: "03-5474940",
  addressHe: "מגדל רוגובין תדהר, קומה 12, דרך מנחם בגין 11, רמת גן, 5268104",
  addressEn: "Rogovin Tidhar Tower, 11 Menachem Begin Rd. (12th floor), Ramat Gan 5268104",
};

export const UI = {
  he: {
    lang: "he",
    dir: "rtl",
    switchLabel: "EN",
    switchHref: "/en",
    firm: "שנקר ושות׳",
    descriptor: "משרד עורכי דין",
    nav: [
      { label: "תחומי עיסוק", href: "/practice-areas" },
      { label: "צוות", href: "/team" },
      { label: "אודות", href: "/about" },
      { label: "צור קשר", href: "/contact" },
    ],
    accessibility: "הצהרת נגישות",
    privacy: "מדיניות פרטיות",
    rights: "כל הזכויות שמורות",
    disclaimer: "המידע באתר הוא כללי בלבד ואינו מהווה ייעוץ משפטי.",
    contactLabel: "יצירת קשר",
    navigate: "ניווט",
  },
  en: {
    lang: "en",
    dir: "ltr",
    switchLabel: "HE",
    switchHref: "/",
    firm: "Shenkar & Co.",
    descriptor: "Law Firm",
    nav: [
      { label: "Practice Areas", href: "/en/practice-areas" },
      { label: "Team", href: "/en/team" },
      { label: "About", href: "/en/about" },
      { label: "Contact", href: "/en/contact" },
    ],
    accessibility: "Accessibility Statement",
    privacy: "Privacy Policy",
    rights: "All rights reserved",
    disclaimer: "The information on this site is general and does not constitute legal advice.",
    contactLabel: "Get in Touch",
    navigate: "Navigate",
  },
} as const;

export const HOME = {
  he: {
    location: "תל אביב · ישראל",
    introHeading: "שנקר ושות׳ - משרד עו״ד בוטיק",
    introBody: [
      "שנקר ושות׳ הוא משרד עורכי דין בוטיק המתמחה במיזוגים ורכישות, הון סיכון ודיני תאגידים. כמשרד בוטיק, אנו מעניקים ללקוחותינו שירות משפטי ברמה הגבוהה ביותר, לצד מעורבות אישית של השותפים בכל עסקה.",
      "בין לקוחותינו נמנים קבוצות עסקיות מובילות, מוסדות פיננסיים, קרנות הון סיכון, משקיעים מוסדיים ופרטיים, וחברות ממגוון ענפים, ובהם טכנולוגיה, שירותים פיננסיים, תעשייה והפצה.",
      "לצד פעילות הליבה שלנו בתחומי המיזוגים והרכישות וההון סיכון, אנו מלווים עסקאות בארץ ועסקאות חוצות גבולות, מיזמים משותפים ועניינים מסחריים שוטפים, לרבות הסדרים מורכבים המערבים טיפול משפטי במדינות שונות.",
      "אנו משלבים מומחיות משפטית עם הבנה מעשית של העסקים והיעדים של לקוחותינו. אנו פועלים לצד לקוחותינו כיועצים ושותפים לדרך ומעניקים ייעוץ אסטרטגי מנקודת מבט עסקית.",
    ],
  },
  en: {
    location: "Tel Aviv · Israel",
    introHeading: "Shenkar & Co. - Boutique Law Firm",
    introBody: [
      "Shenkar & Co. is a boutique law firm focused on mergers and acquisitions, venture capital and corporate law. We offer top-tier professional service together with the personal involvement, dedication and close client relationships of a boutique practice.",
      "Our clients include prominent business groups, financial institutions, venture capital funds, institutional and private investors, and companies across a range of sectors, including technology, financial services, manufacturing and distribution.",
      "Alongside our core M&A and venture capital practice, we advise on domestic and cross-border transactions, joint ventures and ongoing commercial matters, including complex arrangements involving multiple jurisdictions.",
      "We bring legal expertise together with a practical understanding of our clients’ businesses and objectives. We work alongside our clients as trusted advisers, providing strategic, business-minded advice.",
    ],
  },
} as const;

export const PRACTICE_AREAS = {
  he: {
    label: "התמחויות",
    title: "תחומי עיסוק",
    items: [
      {
        num: "01",
        slug: "mergers-acquisitions",
        name: "מיזוגים ורכישות",
        desc: "המשרד מעניק ליווי משפטי מקיף בעסקאות מורכבות של רכישה, מכירה ומיזוג של תאגידים. צוות המשרד מלווה את הלקוחות לאורך כל שלבי העסקה – מבדיקת נאותות קפדנית ובניית מבנה העסקה המיטבי, דרך ניהול המשא ומתן וניסוח הסכמי העסקה, ועד קבלת האישורים הרגולטוריים הנדרשים. בעבודה צמודה עם מנהלים, יזמים ומשקיעים, אנו מתכננים מבני עסקה יצירתיים, בטוחים ויציבים, וממשיכים ללוות את הלקוחות גם לאחר השלמת העסקה. עבודתנו משלבת חשיבה אסטרטגית עם מומחיות משפטית ברמה הגבוהה ביותר, לביצוע מיטבי של העסקאות המשמעותיות במשק.",
      },
      {
        num: "02",
        slug: "high-tech-venture-capital",
        name: "הייטק והון סיכון",
        desc: "תחום ההייטק והון הסיכון במשרדנו מתמקד בליווי חברות טכנולוגיה, יזמים ומשקיעים לאורך כל מחזור החיים של החברה – משלבי ההקמה הראשוניים, דרך סבבי גיוס הון, ועד עסקאות אסטרטגיות ומכירות. אנו מובילים תהליכי השקעה מורכבים, מנסחים ומנהלים הסכמי השקעה, הסכמי מייסדים, חוזי שירותים, הקצאות אופציות ועוד, תוך שילוב הבנה עסקית עמוקה עם מיומנות משפטית גבוהה.",
      },
      {
        num: "03",
        slug: "international-transactions",
        name: "עסקאות חוצות גבולות",
        desc: "תחום העסקאות חוצות הגבולות במשרדנו מתמקד בליווי לקוחות בפעילותם מחוץ לישראל, לרבות עסקאות מורכבות מול גורמים זרים, רגולציה בינלאומית, והשקעות בחו\"ל ובישראל. אנו מייצגים חברות, קרנות השקעה, יזמים ומשקיעים בעסקאות מסחריות בינלאומיות, חוזי שיתוף פעולה, הפצה, רכישות ומכירות בשוק הגלובלי, תוך עבודה שוטפת מול משרדי עורכי דין זרים וגורמים מוסדיים בינלאומיים. עבודתנו משלבת הבנה עסקית של שווקים שונים יחד עם ידע משפטי רחב בתחומי דיני חוזים, תאגידים ורגולציה בינלאומית.",
      },
      {
        num: "04",
        slug: "commercial-ongoing-counsel",
        name: "מסחרי וליווי שוטף",
        desc: "תחום זה עוסק במתן ייעוץ משפטי שוטף לחברות, תוך ליווי פעיל של כל ההיבטים העסקיים והחוזיים של פעילותן. אנו מסייעים לחברות בניהול חוזים, הסכמי ספקים, לקוחות, רישיונות, ניהול סיכונים, עסקאות מסחריות, רגולציה ותפעול שוטף, וכן בהכוונה אסטרטגית בנושאי מבנה התאגיד וממשל תאגידי.",
      },
      {
        num: "05",
        slug: "foreign-embassies",
        name: "שגרירויות זרות",
        desc: "משרד שנקר ושות׳ מעניק ייעוץ משפטי ייעודי, בדיסקרטיות מלאה, לנציגויות דיפלומטיות ולשגרירויות זרות הפועלות בישראל. אנו מטפלים בנכסי נדל״ן, בהסדרי העסקה של עובדי הנציגויות, בעמידה ברגולציה המקומית ובנושאים תפעוליים שוטפים, תוך התמודדות עם נקודות המפגש הייחודיות בין הדין הישראלי לבין כללי המשפט הדיפלומטי הבינלאומי.",
      },
      {
        num: "06",
        slug: "real-estate",
        name: "נדל״ן",
        desc: "משרדנו מעניק ליווי משפטי מקיף בעסקאות רכישת ומכירת נדל\"ן, ובכלל זה ייצוג בעסקאות למגורים, לעסקים וכן ליווי וייצוג יזמים וקבלנים בעסקאות נדל\"ן מורכבות בישראל. למשרדנו ניסיון עשיר בליווי פרויקטים שונים בתחום הנדל\"ן ביניהם, ייזום השבחה ופיתוח, נדל\"ן מניב, התחדשות עירונית, מימון עסקאות נדל\"ן.",
      },
    ],
  },
  en: {
    label: "Expertise",
    title: "Areas of Practice",
    items: [
      {
        num: "01",
        slug: "mergers-acquisitions",
        name: "Mergers & Acquisitions",
        desc: "We provide comprehensive legal support for complex transactions involving the acquisition, sale, or merger of corporate entities. Our firm’s team seamlessly guides clients through every phase of the M&A lifecycle, from conducting meticulous due diligence and optimizing transaction structures, to executing negotiations, drafting definitive agreements and securing necessary regulatory approvals. Working hand-in-hand with corporate executives, entrepreneurs, and investors, we design creative, secure, and robust frameworks for transactions, providing continuous advisory support long after closing. Our practice combines high-level strategic thinking and top-tier legal acumen to seamlessly execute the market’s most significant transactions.",
      },
      {
        num: "02",
        slug: "high-tech-venture-capital",
        name: "High-Tech & Venture Capital",
        desc: "Our high-tech and venture capital practice advises technology companies, entrepreneurs, and investors throughout every phase of the corporate lifecycle. From early-stage formation and funding rounds to strategic transactions and exits, we offer end-to-end strategic counsel that drives growth and protects enterprise value. We guide complex financing processes and structure pivotal operational architecture – including founders’ agreements, investment agreements, service contracts, and equity incentive plans – combining deep industry intelligence with elite transactional execution.",
      },
      {
        num: "03",
        slug: "international-transactions",
        name: "Cross-Border Transactions",
        desc: "Our cross-border transactions practice guides clients through their operations outside Israel, including complex transactions with foreign parties, international regulatory compliance, and strategic investments both abroad and in Israel. We represent domestic and foreign companies, investment funds, entrepreneurs and venture capitalists in international commercial transactions, cross-border joint ventures, international distribution arrangements, and acquisitions and sales in the global market. Collaborating frequently with leading foreign law firms and global financial institutions, our team seamlessly blends sharp market intelligence with a sophisticated understanding of international commercial law.",
      },
      {
        num: "04",
        slug: "commercial-ongoing-counsel",
        name: "Corporate & General Commercial Counsel",
        desc: "We serve as dedicated outside general counsel, actively advising companies on the complete spectrum of commercial and operational matters. Our team provides hands-on guidance on contract management, supplier and customer agreements, risk mitigation, commercial transactions, regulatory compliance, and day-to-day operations, as well as strategic counsel on corporate structuring, board advisory, and corporate governance.",
      },
      {
        num: "05",
        slug: "foreign-embassies",
        name: "Foreign Embassies",
        desc: "Shenkar & Co. offers specialized, highly confidential legal counsel to foreign diplomatic missions and embassies operating within the State of Israel. We handle intricate real estate portfolios, diplomatic employment frameworks, local regulatory compliance, and general operational matters, navigating the unique intersecting boundaries of local law and international diplomatic protocols.",
      },
      {
        num: "06",
        slug: "real-estate",
        name: "Real Estate",
        desc: "Our firm delivers comprehensive legal support in real estate acquisitions and dispositions, representing clients in premium residential and commercial transactions, as well as advising developers and contractors on complex real estate projects across Israel. The firm has extensive experience guiding diverse real estate projects, including project initiation, betterment, development, income-producing real estate, urban renewal initiatives, and project financing.",
      },
    ],
  },
} as const;

export const ABOUT = {
  he: {
    label: "אודות",
    title: "המשרד",
    body: [
      "שנקר ושות׳ הוא משרד עורכי דין בוטיק מוביל, המתמחה במיזוגים ורכישות, הון סיכון ודיני תאגידים. המשרד מעניק ללקוחותיו שירות ברמה המקצועית הגבוהה ביותר, המבוסס על מחויבות אישית, תובנה מקצועית חדה ויחסים ארוכי טווח הנשענים על תוצאות. אנו מייצגים לקוחות מובילים במשק, ובהם קרנות השקעה, חברות טכנולוגיה ומשקיעי הון סיכון, ועובדים באופן שוטף לצד משרדי עורכי הדין המובילים בישראל בעסקאות מורכבות בארץ ומחוצה לה. הניסיון העסקאי הרחב שלנו כולל מיזוגים ורכישות, סבבי השקעה, מימון תאגידי, עסקאות חוצות גבולות, מיזמים משותפים ועוד.",
      "שנקר ושות׳ מדורג מדי שנה בדירוג Dun’s 100 בין המשרדים המובילים בישראל בתחומי המיזוגים והרכישות, קרנות ההשקעה, הטכנולוגיה והמשפט המסחרי הבינלאומי, ומשלב את היכולות של משרד מהשורה הראשונה עם הזמינות והיחס האישי של משרד בוטיק.",
    ],
  },
  en: {
    label: "About",
    title: "The Firm",
    body: [
  "Shenkar & Co. is a premier boutique law firm focused on mergers and acquisitions, venture capital and corporate law. We provide our clients with the highest level of professional service, driven by personal commitment, sharp professional insight, and enduring relationships built on results. We represent a distinguished portfolio of market leaders, including investment funds, technology enterprises, and venture capital investors, and regularly work alongside Israel's leading law firms on sophisticated domestic and cross-border transactions. Our deep transactional experience spans complex domestic and cross-border mergers and acquisitions, investment rounds, corporate financing, joint ventures, and more.",
  "Recognized annually by Dun’s 100 among Israel’s leading practices in M&A, investment funds, technology and international commercial law, Shenkar & Co. combines the capabilities of a top-tier practice with the responsiveness and personal attention of a boutique firm.",
],
  },
} as const;

export const TICKER = {
  he: [
    "ייצוג קרן ההון סיכון Entrée Capital בעסקאות השקעה רבות בחברות הייטק בישראל ובארה״ב",
    "ייצוג גב' מרים נפך מוזס במכירת כלל אחזקותיה בידיעות אחרונות לנוני מוזס",
    "ייצוג אלטשולר שחם בעסקת רכישת מניות חברת לידר שוקי הון מבעלת השליטה בחברה",
    "ייצוג אלטשולר שחם פיננסים ברכישת חברת קרדיטים למתן אשראי לעסקים",
    "ייצוג חברת פלסטניר בע״מ במכירת פעילותה העסקית לחברת פלטופיל הזורע בע״מ, חברה ציבורית",
    "ייצוג חברת Care שירותי רפואה במכירת חלק ממניותיה לחברת ההשקעות של בנק מזרחי טפחות",
    "ייצוג אלטשולר שחם בהקמת iFunds Capital, פלטפורמה להשקעות אלטרנטיביות למשקיעים כשירים",
    "ייצוג שגרירויות אירופאיות, לרבות האיחוד האירופי, במגוון נושאים הקשורים לפעילותן בישראל",
  ],
  en: [
    "Representation of Entrée Capital in numerous investment transactions in high-tech companies in Israel and the United States",
    "Representation of Ms. Miriam Nofech-Mozes in the sale of all of her holdings in Yedioth Ahronoth to Noni Mozes",
    "Representation of Altshuler Shaham in the acquisition of shares of Leader Capital Markets from the company’s controlling shareholder",
    "Representation of Altshuler Shaham Finance in the acquisition of Credits, a business credit company",
    "Representation of Plastnir Ltd. in the sale of its business operations to Platofil Hazorea Ltd., a public company",
    "Representation of Care Medical Services in the sale of part of its shares to Mizrahi Tefahot’s investment arm",
    "Representation of Altshuler Shaham in the establishment of iFunds Capital, an alternative investments platform for qualified investors",
    "Representation of European embassies, including the European Union, in various matters relating to their activities in Israel",
  ],
} as const;

