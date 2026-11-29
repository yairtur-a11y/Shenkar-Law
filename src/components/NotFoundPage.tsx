import Link from "next/link";
import PageShell from "@/components/PageShell";
import type { Lang } from "@/data/content";

const COPY = {
  he: {
    eyebrow: "שגיאה 404",
    title: "העמוד לא נמצא",
    body: "ייתכן שהקישור שגוי או שהעמוד הועבר. אפשר לחזור לדף הבית או ליצור איתנו קשר.",
    home: "לדף הבית",
    homeHref: "/",
    contact: "צור קשר",
    contactHref: "/contact",
  },
  en: {
    eyebrow: "Error 404",
    title: "Page not found",
    body: "The link may be incorrect or the page may have moved. You can return to the home page or get in touch with us.",
    home: "Back to home",
    homeHref: "/en",
    contact: "Contact",
    contactHref: "/en/contact",
  },
} as const;

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];

  return (
    <PageShell lang={lang}>
      <section className="flex min-h-[70vh] items-center pt-[72px]">
        <div className="narrow py-28">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="display-title">{t.title}</h1>
          <div className="gold-rule mb-8 mt-6" />
          <p className="body-text max-w-xl text-lg">{t.body}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={t.homeHref}
              className="border border-gold px-7 py-3 text-sm uppercase tracking-[.15em] text-gold no-underline transition-colors hover:bg-gold hover:text-navy"
            >
              {t.home}
            </Link>
            <Link
              href={t.contactHref}
              className="border border-white/20 px-7 py-3 text-sm uppercase tracking-[.15em] text-ivory no-underline transition-colors hover:border-gold hover:text-gold"
            >
              {t.contact}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
