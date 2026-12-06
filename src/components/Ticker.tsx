"use client";

import { useEffect, useState } from "react";
import { TICKER, type Lang } from "@/data/content";

// Moving content must be pausable (WCAG 2.2.2 / IS 5568), so the ticker has a
// pause button and starts paused for visitors who asked their device to
// reduce motion.
export default function Ticker({ lang }: { lang: Lang }) {
  const items = TICKER[lang];
  const isHebrew = lang === "he";
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Runs once in the browser after the page loads; the server can't know this setting.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (query.matches) setPaused(true);
  }, []);

  const animationName = isHebrew
    ? "shenkarTickerScrollRight"
    : "shenkarTickerScrollLeft";

  const label = isHebrew ? "עסקאות נבחרות" : "Selected transactions";
  const buttonLabel = paused
    ? isHebrew
      ? "הפעלת גלילת העסקאות"
      : "Play transactions ticker"
    : isHebrew
      ? "עצירת גלילת העסקאות"
      : "Pause transactions ticker";

  const renderItems = (prefix: string) =>
    items.map((item, i) => (
      <span
        key={`${prefix}-${i}`}
        className="inline-flex items-center"
        dir={isHebrew ? "rtl" : "ltr"}
      >
        <span>{item}</span>
        <span className="mx-5 text-lg font-semibold text-gold" aria-hidden>
          •
        </span>
      </span>
    ));

  return (
    <div
      className="group relative flex h-12 items-center overflow-hidden border-y border-white/10 bg-navy/35 text-[13px] uppercase tracking-[.12em] text-ivory/85 backdrop-blur-[4px]"
      dir="ltr"
      role="region"
      aria-label={label}
    >
      <div
        className="flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]"
        dir="ltr"
        style={{
          transform: isHebrew ? "translateX(-50%)" : "translateX(0)",
          animationName,
          animationDuration: "64s",
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDelay: "1.5s",
          animationFillMode: "both",
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        <div className="flex shrink-0 whitespace-nowrap">
          {renderItems("first")}
        </div>

        <div className="flex shrink-0 whitespace-nowrap" aria-hidden>
          {renderItems("second")}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-navy/45 to-transparent"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-navy/45 to-transparent"
      />

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={buttonLabel}
        title={buttonLabel}
        className={`absolute inset-y-0 z-10 flex w-11 items-center justify-center bg-navy/80 text-ivory/80 transition-colors hover:text-gold focus-visible:text-gold ${
          isHebrew ? "left-0" : "right-0"
        }`}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M2 1 L11 6 L2 11 Z" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <rect x="2" y="1" width="3" height="10" fill="currentColor" />
            <rect x="7" y="1" width="3" height="10" fill="currentColor" />
          </svg>
        )}
      </button>

      <style>{`
        @keyframes shenkarTickerScrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes shenkarTickerScrollRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
