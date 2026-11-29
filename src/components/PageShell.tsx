import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UI, type Lang } from "@/data/content";

export default function PageShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const ui = UI[lang];
  return (
    <div className="site-shell" lang={ui.lang} dir={ui.dir}>
      {/* Keyboard users can jump past the navigation straight to the content */}
      <a href="#main" className="skip-link">
        {lang === "he" ? "דלג לתוכן הראשי" : "Skip to main content"}
      </a>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} />
    </div>
  );
}
