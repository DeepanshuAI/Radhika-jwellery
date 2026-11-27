# Radhika Jewellery

Premium jewellery storefront built with Next.js App Router, React and Tailwind CSS. The current catalogue and store details are maintained in `src/data`; keep product and business information aligned with owner-approved records.

## Local development

```bash
npm ci
npm run dev
```

Set `SITE_URL` to the canonical HTTPS site origin when it is known. Vercel deployments use `VERCEL_PROJECT_PRODUCTION_URL` as the fallback so preview deployment URLs do not become canonical. See `.env.example` and [the SEO growth plan](docs/seo-growth-plan.md).

## Main routes

- `/` — storefront homepage
- `/shop` and `/shop/[category]` — product catalogue
- `/jewellery/[slug]` — product detail pages
- `/collections` and `/collections/[slug]` — curated collections
- `/bridal` — primary bridal landing page
- `/guides` and `/guides/[slug]` — jewellery buying guides
- `/store`, `/contact`, `/appointment`, `/about` — store and brand information
- `/robots.txt` and `/sitemap.xml` — crawler configuration

The search and wishlist routes are marked `noindex`. Query filters are client-side and do not create indexable parameter URLs. Empty categories are omitted from the sitemap. The bridal category and collection aliases permanently redirect to `/bridal` to avoid duplicate landing pages.

## Domain migration

`SITE_URL` is the single application-level canonical origin. Set it to the final Radhika domain in Vercel after the owner chooses that domain; this repository deliberately does not assume a new domain. Follow the redirect, verification and sitemap steps in `docs/seo-growth-plan.md`.

## SEO content

Buying guides are maintained in `src/data/guides.ts`. The gold purity guide cites BIS consumer guidance. Keep guides useful, reviewed and distinct; do not generate city pages by swapping place names. The promotion system remains empty until an approved, current campaign is supplied in `src/data/promotions.ts`.
