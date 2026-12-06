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

## Tech
- Next.js 14 App Router, TypeScript, Tailwind.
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
- **English home intro draft** in `src/data/content.ts` (if it is still uncommitted). It rewrites the intro to lead with M&A and venture capital. It is waiting for his approval before upload.
- Possibly align the Hebrew intro and About text ("משפט עסקי בינלאומי") with the M&A/VC focus. This has been offered but not yet requested.
- **Deferred** until he has budget:
  - Upgrade Next.js. Version 14 is end-of-life, and `npm audit` reports vulnerabilities.
  - Add a privacy policy page in Hebrew and English.
- Adv. Shay Amar has no photo yet (`photo: ""` in `team.ts`). When the owner sends one, add it to `public/images/team1` and link it.
