import { SITE, UI, type Lang } from "@/data/content";

function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function mailHref(email: string) {
  return `mailto:${email}`;
}

function mapsHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export default function Contact({ lang }: { lang: Lang }) {
  const ui = UI[lang];

  // Phone and fax are always shown left-to-right (so the "+" stays in front,
  // also on the Hebrew page) and in the body font used on the Hebrew site.
  const items: {
    k: string;
    v: string;
    href?: string;
    external?: boolean;
    ltr?: boolean;
  }[] =
    lang === "he"
      ? [
          { k: "טלפון", v: SITE.phoneLocal, href: phoneHref(SITE.phone), ltr: true },
          { k: "פקס", v: SITE.faxLocal, ltr: true },
          { k: "דוא״ל", v: SITE.email, href: mailHref(SITE.email) },
          {
            k: "כתובת",
            v: SITE.addressHe,
            href: mapsHref(SITE.addressHe),
            external: true,
          },
        ]
      : [
          { k: "Phone", v: SITE.phone, href: phoneHref(SITE.phone), ltr: true },
          { k: "Fax", v: SITE.fax, ltr: true },
          { k: "Email", v: SITE.email, href: mailHref(SITE.email) },
          {
            k: "Address",
            v: SITE.addressEn,
            href: mapsHref(SITE.addressEn),
            external: true,
          },
        ];

  return (
    <section className="bg-panel py-28" dir={ui.dir}>
      <div className="container">
        <p className="eyebrow">{ui.contactLabel}</p>
        <h1 className="display-title">{ui.contactLabel}</h1>
        <div className="gold-rule mb-16 mt-5" />

        <div className="border-t border-rule">
          {items.map((item) => (
            <div
              key={item.k}
              className="grid gap-4 border-b border-rule py-8 md:grid-cols-[140px_1fr] md:items-baseline"
            >
              <span className="text-[15px] uppercase tracking-[.15em] text-gold">
                {item.k}
              </span>

              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  dir={item.ltr ? "ltr" : undefined}
                  className={`${item.ltr ? "font-body justify-self-start" : "font-display"} text-[clamp(18px,2vw,26px)] font-light leading-snug text-ivory no-underline hover:text-gold`}
                >
                  {item.v}
                </a>
              ) : (
                <span
                  dir={item.ltr ? "ltr" : undefined}
                  className={`${item.ltr ? "font-body justify-self-start" : "font-display"} text-[clamp(18px,2vw,26px)] font-light leading-snug text-ivory`}
                >
                  {item.v}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}