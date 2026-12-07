# Shenkar & Co. website (shenkarlaw.co.il)

Website of the law firm Shenkar & Co. (שנקר ושות׳), Ramat Gan.
Owner: Adv. Yair Turgeman, a partner at the firm. He is not a developer.

## Working with the owner
- **Answer in Hebrew**, in plain language with no jargon.
- **Nothing goes live without his explicit approval.** Show the change first: run the site locally, take screenshots, or describe the exact wording. Pushing to `main` publishes it.
- **Ask before deleting anything.**
- Do not touch any folder named "אפצה". It is unrelated.

## Content rules he has set
- The firm specializes in **M&A, venture capital and corporate law**. It also handles cross-border deals and joint ventures. It is **not** an international-law firm, so never describe it as specializing in international law.
- **Opening hours** (Sun–Thu 08:00–20:00) appear in Google structured data only (`StructuredData.tsx`), never as visible text on the site.
- Do not add contact buttons or calls-to-action. The site is not used to bring in clients.
- Do not add LinkedIn links.
- Contact details shown on the site are the office's, not personal ones.
- Hebrew pages show phone and fax as 03-… (`SITE.phoneLocal`/`faxLocal`); English pages show +972.
- The Dun's 100 ranking was removed (December 2026) because it is not current. Don't add it back unless he asks.
- The practice area is called "מסחרי בינלאומי" / "Cross-Border Transactions". In Hebrew never write "חוצות גבולות"; he dislikes it. Use "מסחרי בינלאומי" / "עסקאות מסחריות בינלאומיות" (international commercial, not international law). Its URL slug stays `international-transactions` so old links keep working.

## Tech
- Next.js 16 App Router, React 19, TypeScript, Tailwind. Upgraded from 14 in December 2026. Dynamic pages read `params` as a Promise. Linting uses ESLint 9 (`eslint.config.mjs`, `npm run lint`).
- Two languages, each with its own root layout:
  - `src/app/(he)`: Hebrew, RTL, at `/`.
  - `src/app/(en)/en`: English, LTR, at `/en`.
- Content lives in:
  - `src/data/content.ts` for all page texts in both languages.
  - `src/data/team.ts` for the lawyers.
- Lawyer photos are in `public/images/team1`.
- SEO helpers are in `src/lib/seo.ts`: `pageMetadata()` builds the title, canonical, hreflang and Open Graph for every page.
- Fonts are in `src/lib/fonts.ts`.
- Security headers, including the CSP, and redirects are in `next.config.mjs`.
- Vercel Web Analytics comes from `@vercel/analytics`. Stats are in the Vercel dashboard, under the project's Analytics tab.

## Run and deploy
- Local: `npm run build` and then `npm start`, which serves http://localhost:3000. `.claude/launch.json` runs `next start` on port 3000.
- GitHub repo: `yairtur-a11y/Shenkar-Law`. Branch: `main`.
- Hosting: Vercel project **`shenkar-law-3`** (team "yair-s-projects8", Hobby plan). Pushing to `main` deploys automatically.
- Check a deploy with `gh api repos/yairtur-a11y/Shenkar-Law/commits/<sha>/status`, then check the live site.
- Google Search Console is verified for both the domain property and the www property. The sitemap was submitted.

## Open items
- Done in December 2026:
  - The home intro and the About page (Hebrew and English) were rewritten to lead with M&A and VC.
  - The bios and Google descriptions were aligned.
  - A privacy policy page was added (`/privacy`, `PrivacyPage.tsx`). Claude drafted it, and he approved uploading it without asking for changes.
  - The Next.js upgrade was done.
- Offered and not yet requested:
  - The header logo overlaps the nav at medium widths (~800px).
  - A static list of selected transactions instead of only the moving ticker.
- Team photos are 900x1200 (3:4) with matching head framing. The originals and the crop script are in `assets/team-originals/` (not served). To add or replace a photo, put the original there, add its hair-top, chin and face-centre to `crop-photos.js`, and run `node assets/team-originals/crop-photos.js "<repo path>"`.
- Tomer's photo has a white background, while the rest are grey. Oren got a new grey photo in December 2026 (`oren-2026.jpg`; a new file name so cached copies of the old one are not served).
- Dikla Levy (office manager, `dikla-levy`; the old `dikla-levi` URL redirects) is the last entry in `team.ts`. Her profile has no education or admission sections.
