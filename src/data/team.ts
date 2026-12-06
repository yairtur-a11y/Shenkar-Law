export interface TeamMember {
  slug: string;
  email: string;
  titleHe: string;
  titleEn: string;
  nameHe: string;
  nameEn: string;
  bioHe: string[];
  bioEn: string[];
  educationHe: string[];
  educationEn: string[];
  admissionHe: string[];
  admissionEn: string[];
  photo: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "oren-shenkar",
    email: "Oren@shenkarlaw.co.il",
    titleHe: "שותף מייסד",
    titleEn: "Founding Partner",
    nameHe: "עו״ד אורן שנקר",
    nameEn: "Adv. Oren Shenkar",
    bioHe: [
      "עו״ד אורן שנקר מלווה תאגידים מובילים ואישים בכירים בעסקאות מורכבות במגוון תחומים, הן בישראל והן מחוצה לה, בדגש על עסקאות מיזוגים ורכישות.",
      "בנוסף לייעוץ בדיני תאגידים ושוק ההון וכן ייצוגן של קרנות הון סיכון וחברות הזנק בעסקאות השקעה וגיוס הון, אורן נחשב כחלוץ וכעו״ד מוביל בתחום הקנאביס הרפואי בישראל ונטל חלק פעיל בייסוד מיזמים משותפים במספר מדינות ברחבי העולם בהן אושרה הפעילות בתחום זה.",
      "בין השנים 1999–2003 עבד אורן בפירמת Sullivan & Cromwell בניו יורק, המדורגת כאחת משלוש פירמות עורכי הדין היוקרתיות ביותר בארה״ב, שם היה מעורב בליווי עסקאות מיזוגים ורכישות בשווי מיליארדי דולרים.",
    ],
    bioEn: [
  "Adv. Oren Shenkar advises leading corporations and senior executives on complex, high-stakes transactions across diverse sectors, both in Israel and internationally, with a sharp focus on mergers and acquisitions.",
  "Beyond his sophisticated corporate and capital markets practice, where he regularly guides venture capital funds and startups through strategic fundraising rounds, Oren is widely recognized as a pioneer and preeminent legal expert in Israel’s medical cannabis sector, renowned for architecting cross-border joint ventures and regulatory frameworks globally.",
  "Prior to founding the firm, Oren practiced at the New York headquarters of Sullivan & Cromwell, one of the most prestigious law firms in the United States, where he executed multi-billion-dollar mergers and acquisitions.",
    ],
    educationHe: [
      "תואר ראשון במשפטים (LL.B.), האוניברסיטה העברית, 1995 (בהצטיינות).",
      "תואר שני במשפטים (LL.M.), אוניברסיטת קולומביה, 1999 (בהצטיינות יתרה) - זוכה פרס ע״ש וולטר גלהורן, המוענק לסטודנט שמסיים את התואר הראשון במחזור.",
    ],
    educationEn: [
      "LL.B., The Hebrew University of Jerusalem, 1995 (cum laude).",
      "LL.M., Columbia University, 1999 (with highest honors) - recipient of the Walter Gellhorn Prize, awarded to the top graduating student of the class.",
    ],
    admissionHe: [
      "לשכת עורכי הדין בישראל, 1996",
      "לשכת עורכי הדין של מדינת ניו יורק, 2000",
    ],
    admissionEn: ["Israel Bar Association, 1996", "New York State Bar, 2000"],
    photo: "/images/team1/oren.jpg",
  },
  {
    slug: "sarah-david",
    email: "Sarah@shenkarlaw.co.il",
    titleHe: "שותפה",
    titleEn: "Partner",
    nameHe: "עו״ד שרה דויד",
    nameEn: "Adv. Sarah David",
    bioHe: [
  "עו״ד שרה דויד מלווה תאגידים ממגוון סקטורים עסקיים, בדגש על גיוסי הון, מיזוגים ורכישות ועסקאות מסחריות. בנוסף, שרה מעניקה ייעוץ שוטף ליזמים, משקיעים פרטיים ולתאגידים במגוון ההיבטים המשפטיים של פעילותם המקומית והבינלאומית, לרבות בהיבטי ממשל תאגידי, מימון ונושאים מסחריים אחרים.",
  "שרה הצטרפה למשרד לאחר עבודה במחלקה למשפט בין-לאומי בייעוץ וחקיקה תחת המשנה ליועץ המשפטי לממשלה, והפכה לשותפה בשנת 2026.",
    ],
    bioEn: [
  "Adv. Sarah David specializes in commercial and corporate law, with an emphasis on investments and venture capital, M&A and cross-border commercial transactions in various business fields. Sarah also provides ongoing counsel to entrepreneurs, companies, investors and VC funds in the various legal aspects of their local and international operations, including corporate governance, financing and other commercial matters.",
  "Prior to joining the firm, Sarah worked at the Office of the Deputy Attorney General (International Law). Sarah was made partner in 2026.",
    ],
    educationHe: ["תואר ראשון במשפטים (LL.B), אוניברסיטת בר-אילן, 2019"],
    educationEn: ["LL.B., Bar-Ilan University, 2019"],
    admissionHe: ["לשכת עורכי הדין בישראל, 2020"],
    admissionEn: ["Israel Bar Association, 2020"],
    photo: "/images/team1/sarah.jpg",
  },
  {
    slug: "yair-turgeman",
    email: "Yair@shenkarlaw.co.il",
    titleHe: "שותף",
    titleEn: "Partner",
    nameHe: "עו״ד יאיר תורגמן",
    nameEn: "Adv. Yair Turgeman",
    bioHe: [
  "עו״ד יאיר תורגמן מלווה עסקאות רכישות ומיזוגים, השקעות הון סיכון ועסקאות חוצות גבולות. בנוסף, יאיר מעניק ייעוץ שוטף לתאגידים במגוון ההיבטים המשפטיים של פעילותם, לרבות בהיבטי ממשל תאגידי, מימון ונושאים מסחריים אחרים.",
  "יאיר הצטרף למשרדנו לאחר מספר שנים שבהן עסק בליטיגציה אזרחית וייצג את המדינה וגופים מוסדיים מובילים במשק. יאיר הפך לשותף בשנת 2026.",
    ],
    bioEn: [
  "Adv. Yair Turgeman specializes in mergers and acquisitions, venture capital financing, and cross-border transactions. He also provides ongoing counsel to domestic and foreign corporations, with particular expertise in corporate governance, financing and strategic commercial transactions.",
  "Prior to joining the firm, Yair spent several years handling complex civil litigation, while representing the State of Israel and prominent institutional entities. Yair was made partner in 2026.",
    ],
    educationHe: [
      "תואר ראשון במשפטים (LL.B), הקריה האקדמית אונו, 2015",
      "תואר שני במשפטים (LL.M), אוניברסיטת תל אביב, 2020",
    ],
    educationEn: [
      "LL.B., Ono Academic College, 2015",
      "LL.M., Tel Aviv University, 2020",
    ],
    admissionHe: ["לשכת עורכי הדין בישראל, 2019"],
    admissionEn: ["Israel Bar Association, 2019"],
    photo: "/images/team1/yair-photo.jpg",
  },
  {
    slug: "tomer-laks",
    email: "Tomer@shenkarlaw.co.il",
    titleHe: "עורך דין",
    titleEn: "Attorney",
    nameHe: "עו״ד תומר לקס",
    nameEn: "Adv. Tomer Laks",
    bioHe: [
      "עו״ד תומר לקס מתמחה במשפט מסחרי, דיני תאגידים, מיזוגים ורכישות ועסקאות חוצות גבולות. תומר החל את דרכו המשפטית כמתמחה במשרדנו ושב למשרד כעורך דין עם הסמכתו.",
    ],
    bioEn: [
  "Adv. Tomer Laks specializes in corporate law, mergers and acquisitions, and cross-border transactions. Following his internship at the firm, Tomer returned to Shenkar & Co. as an associate upon his admission to the bar.",
    ],
    educationHe: [
      "תואר ראשון במשפטים (LL.B), אוניברסיטת תל אביב, 2020",
      "תואר מוסמך במנהל עסקים (MBA), אוניברסיטת בר-אילן, 2009",
      "תואר ראשון בהנדסת תעשייה וניהול (B.Sc), הטכניון, 2000",
    ],
    educationEn: [
      "LL.B., Tel Aviv University, 2020",
      "MBA, Bar-Ilan University, 2009",
      "B.Sc. in Industrial Engineering and Management, Technion, 2000",
    ],
    admissionHe: ["לשכת עורכי הדין בישראל, 2022"],
    admissionEn: ["Israel Bar Association, 2022"],
    photo: "/images/team1/tomer.jpg",
  },
  {
    slug: "don-emil-rantissi",
    email: "Don@shenkarlaw.co.il",
    titleHe: "עורך דין",
    titleEn: "Attorney",
    nameHe: "עו״ד דון אמיל רנתיסי",
    nameEn: "Adv. Don Emil Rantissi",
    bioHe: [
      "עו״ד דון אמיל רנתיסי עוסק במשפט מסחרי ובדיני חברות, עם התמקדות בעסקאות מיזוגים ורכישות. דון מעניק ליווי וייעוץ מקיף ללקוחות פרטיים ותאגידים, תוך התייחסות למכלול ההיבטים המשפטיים הנוגעים לפעילותם.",
      "דון הצטרף לצוות עורכי הדין לאחר השלמת התמחות במשרדנו ומעבר מבחני הלשכה בהצלחה.",
    ],
    bioEn: [
      "Adv. Don Emil Rantissi practices general commercial and corporate law, with a focus on mergers and acquisitions. He provides comprehensive day-to-day counsel to investors and corporates, addressing the full spectrum of their commercial and operational activities. Don joined the firm as an associate following the completion of his internship at our firm.",
    ],
    educationHe: ["תואר ראשון במשפטים (LL.B), המרכז האקדמי רמת גן, 2023"],
    educationEn: ["LL.B., Ramat Gan Academic Center, 2023"],
    admissionHe: ["לשכת עורכי הדין בישראל, 2024"],
    admissionEn: ["Israel Bar Association, 2024"],
    photo: "/images/team1/don.jpg",
  },
  {
    slug: "shay-amar",
    email: "Shay@shenkarlaw.co.il",
    titleHe: "עורך דין",
    titleEn: "Attorney",
    nameHe: "עו״ד שי עמר",
    nameEn: "Adv. Shay Amar",
    bioHe: [
      "עו״ד שי עמר מתמחה במשפט מסחרי, דיני תאגידים, מיזוגים ורכישות ועסקאות חוצות גבולות. שי הצטרף למשרדנו לאחר התמחות במחלקת חדלות פירעון והבראת חברות באחד המשרדים הגדולים בארץ.",
    ],
    bioEn: [
      "Adv. Shay Amar specializes in commercial and corporate law, mergers and acquisitions, and cross-border transactions. Shay joined the firm following his internship in the Insolvency and Corporate Restructuring department of one of Israel’s leading law firms.",
    ],
    educationHe: ["תואר ראשון במשפטים (LL.B), המסלול האקדמי המכללה למנהל, 2024"],
    educationEn: ["LL.B., The College of Management Academic Studies, 2024"],
    admissionHe: ["לשכת עורכי הדין בישראל, 2026"],
    admissionEn: ["Israel Bar Association, 2026"],
    photo: "/images/team1/shay.jpg",
  },
  {
    slug: "dikla-levi",
    email: "Office@ShenkarLaw.co.il",
    titleHe: "מנהלת המשרד",
    titleEn: "Office Manager",
    nameHe: "דקלה לוי",
    nameEn: "Dikla Levi",
    bioHe: [
      "דקלה לוי היא מנהלת המשרד, ואחראית על ניהולו השוטף ועל התיאום מול לקוחות המשרד. דקלה מלווה את צוות המשרד בכל ההיבטים המנהליים והתפעוליים של פעילותו.",
    ],
    bioEn: [
      "Dikla Levi is the firm’s Office Manager, responsible for its day-to-day management and for coordination with the firm’s clients. Dikla supports the team across all administrative and operational aspects of the firm’s work.",
    ],
    educationHe: [],
    educationEn: [],
    admissionHe: [],
    admissionEn: [],
    photo: "/images/team1/dikla.jpg",
  },
];