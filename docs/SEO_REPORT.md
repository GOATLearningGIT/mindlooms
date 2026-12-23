# Technical SEO & Production Domain Report

## 1. Verified Production Domain
- **Domain:** `https://mindlooms.vercel.app`
- **Live HTTP Status:** `200 OK` (`Server: Vercel`, `Cache-Control: public, max-age=0, must-revalidate`)
- **Indexability Headers:** No `X-Robots-Tag: noindex` header present on production; `<meta name="robots" content="index, follow">` rendered in HTML.
- **Root Cause Fixed:** Previously, `https://mindlooms.vercel.app/robots.txt` and `/sitemap.xml` emitted `http://localhost:3000` because `NEXT_PUBLIC_SITE_URL` was unset on Vercel and `src/config/site.ts` fell back to `http://localhost:3000`.
- **Fix Applied (`src/config/site.ts`):**
  - Resolves `NEXT_PUBLIC_SITE_URL` (ignoring placeholder `example.com` values), then `VERCEL_PROJECT_PRODUCTION_URL`, then `https://mindlooms.vercel.app` in production (`http://localhost:3000` in development).
  - Verified in local production build (`next start`): `<link rel="canonical" href="https://mindlooms.vercel.app">` and `robots.txt` / `sitemap.xml` now emit `https://mindlooms.vercel.app`.

## 2. Implemented Metadata & Structured Data
- **Homepage Title (`src/app/page.tsx`):** `Mindlooms | Software Products, AI & Immersive 3D Websites`
- **Meta Description (`src/config/site.ts`):** `Mindlooms builds software products, intelligent automation and immersive 3D websites for businesses and real estate developers in India.`
- **Icons (`src/app/layout.tsx`):** `icon` and `apple` pointing to `/icon.svg`.
- **JSON-LD (`src/app/layout.tsx`, `src/features/contact/ContactSection.tsx`):** `Organization`, `WebSite`, and `FAQPage` schemas verified (`jsonLdCount: 2` on `/`), containing only verified business details and no fabricated addresses, reviews, ratings, or real estate listings.

## 3. Google Search Console Setup Status
- **Status:** Ready for verification (not yet linked — requires Google Search Console account access).
- **Recommended Property Type:** URL-prefix property: `https://mindlooms.vercel.app/` (required for provider-owned `.vercel.app` subdomains where root DNS TXT records cannot be added).
- **Next Steps:**
  1. Deploy the updated `main` branch to Vercel (and optionally set `NEXT_PUBLIC_SITE_URL=https://mindlooms.vercel.app` in Vercel Project Settings → Environment Variables).
  2. In Google Search Console, add URL-prefix property `https://mindlooms.vercel.app/` and verify via HTML tag (`metadata.verification.google` in `src/app/layout.tsx`) or HTML verification file in `public/`.
  3. Submit `https://mindlooms.vercel.app/sitemap.xml`, inspect `https://mindlooms.vercel.app/`, and request indexing.

## 4. Future SEO Content Roadmap
- `/products/society-management` — dedicated landing page targeting society management software (Mumbai / India).
- `/experiences` — dedicated showcase targeting interactive 3D real estate websites and architectural visualization.
- Future case-study or architecture pages only when real client projects or live pilot deployments are confirmed.

## 5. Brand-entity, AEO & GEO pass (2026-12-22)
- **Brand variants:** `site.alternateNames` (Mind Looms, MindLooms, Mindloom, Mind Loom, …) feed `alternateName` on the Organization and WebSite schema and the `keywords` meta.
- **Organization schema:** now `Organization` + `ProfessionalService` with Mumbai `PostalAddress`, `legalName`, `image`, and email/phone when configured.
- **Product schema:** `SoftwareApplication` for Mindlooms Property on `/products/society-management` (no ratings or prices invented).
- **FAQ / AEO:** added "Where is Mindlooms based?"; closed accordion answers are now in the HTML (hidden) so crawlers see every answer, not just the open one.
- **GEO:** new `/llms.txt` route (`src/app/llms.txt/route.ts`), generated from `site` + `content` config.
- **Verification:** set `GOOGLE_SITE_VERIFICATION` and/or `BING_SITE_VERIFICATION` in the deploy environment to emit Search Console / Bing tags.
- **Off-site (not code):** a custom domain, a Google Business Profile at the Ghatkopar address, and consistent LinkedIn/Instagram/X profiles linking back are the biggest remaining ranking levers.

## 6. Services page + score loop (2026-12-22)
- **New `/services` route** targeting "software development company Mumbai / India", custom software, SaaS, AI automation, web apps, cloud, UI/UX. `Service` + `OfferCatalog` + `FAQPage` schema; linked from header nav, footer, sitemap (0.9) and `/llms.txt`. Content lives in `services` / `serviceFaqs` in `src/config/content.ts` (no invented clients, stats or awards).
- **Lighthouse 12 (local prod build), all 9 routes:** SEO 100, Accessibility 100, Best Practices 100, zero failing audits.
  - Fixed: contact heading order (FAQ heading now one level below the section heading), "Auto" toggle accessible names, CSP violation from Zod's eval probe (`z.config({ jitless: true })`).
- **Custom checks, all routes:** exactly one `<h1>`, canonical present, titles ≤ 65 chars, descriptions 50–160 chars, no duplicate titles/descriptions, all JSON-LD parses, every route in the sitemap.

## 7. Indexing status (Dec 2026)
- Google `site:mindlooms.in` returned **0 results**: the domain was not indexed yet, so it could not rank even for its own name.
- `mindlooms.vercel.app` is an old, separate Vercel project serving a stale copy whose canonical points to itself. Redirect it to https://www.mindlooms.in (or delete that project) in its own Vercel dashboard.
- IndexNow key file: `public/c90734ae3f6a91b75f5ef89df068bdc3.txt` (public by design; used to notify Bing/Yandex of new URLs). Re-ping after adding pages:
  `curl -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' -d '{"host":"www.mindlooms.in","key":"c90734ae3f6a91b75f5ef89df068bdc3","urlList":[...]}'`
