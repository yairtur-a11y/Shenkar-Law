import { Assistant, Cormorant_Garamond, Noto_Sans_Hebrew } from "next/font/google";

// Font of the Hebrew firm name in the header. It used to be requested by
// name only and never loaded, so browsers silently fell back to Arial.
const brand = Assistant({
  subsets: ["hebrew", "latin"],
  weight: ["400"],
  variable: "--font-brand",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  // Only the weights the design actually uses (light headings, regular text)
  weight: ["300", "400"],
  variable: "--font-cormorant",
  display: "swap",
});

const body = Noto_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const fontClassName = `${cormorant.variable} ${body.variable} ${brand.variable}`;
