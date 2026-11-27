# Radhika Jewellery SEO Growth Plan

This is a qualitative, research-based keyword map for the current catalogue and site structure. It contains no search-volume, ranking-difficulty or traffic estimates. Validate demand and performance in Google Search Console, Bing Webmaster Tools and a keyword research platform before assigning numeric targets.

## Search intent map

| Priority | Search theme | Best current destination | Notes |
| --- | --- | --- | --- |
| 1 | Gold rings, earrings, necklaces, chains, bangles and bracelets | `/shop/[category]` and genuine product pages | Current catalogue supports these groups. Keep specifications and prices aligned with the item and current quote. |
| 2 | Bridal jewellery, wedding jewellery, bridal sets | `/bridal` | One primary bridal landing page; duplicate `/shop/bridal` and `/collections/bridal` URLs redirect here. |
| 3 | Diamond jewellery, diamond earrings and rings | Relevant product pages and current collection pages | Use only where the actual product record confirms the stone and metal details. |
| 4 | Everyday and lightweight jewellery | Relevant products and the everyday collection | Use “lightweight” only for items whose weight and intended use have been confirmed. |
| 5 | Jewellery gifts and occasion jewellery | `/guides/jewellery-gifting-guide` and `/guides/choosing-jewellery-for-occasions` | Informational intent that supports product discovery without promising an unconfirmed offer or delivery service. |
| 6 | Gold purity, BIS hallmarking, pricing and jewellery care | `/guides/*` | Educational content links to official BIS references where it discusses hallmark details. |
| Later | Silver jewellery, mangalsutra and offer searches | Add a category or campaign page only when real products or an approved live campaign are supplied | Do not index an empty category or publish a discount without terms and dates. |

## City targeting

The current codebase has a Kurukshetra store page. It does not establish branches, delivery coverage or customer service availability in other cities. Do not create city landing pages or local business listings for Delhi, Gurugram, Noida, Jaipur, Mumbai, Chandigarh, Bengaluru, Hyderabad, Lucknow, Ahmedabad, Kolkata, Pune, Chennai, Indore or Ludhiana based on keyword variants alone.

For nationwide growth, build relevance through genuine product/category pages and useful buying guides. Consider a city-specific landing page only when Radhika Jewellery can provide distinct, accurate information for that audience (for example, confirmed delivery terms, service support or a real local presence). Compare city and product query performance in Search Console before choosing where to invest.

## Measurement

After the production domain is confirmed and verified in Search Console, submit `/sitemap.xml` and monitor impressions, clicks, CTR and query/page pairs by category and guide. Review the data monthly; do not treat a keyword list as a forecast.

## Owner verification before expanding commerce markup

- Confirm the production domain and set `SITE_URL` in Vercel for production and preview environments.
- Confirm the store address, telephone, opening hours and any map listing before publishing local business structured data.
- Confirm product names, descriptions, material, purity, weight, stones, price and current stock with the catalogue owner.
- Supply genuine shipping, returns, exchange and payment terms before adding policy pages or delivery claims.
- Supply approved offer copy, terms, start/end times and landing pages before activating a promotion.

## Domain migration checklist

1. Set `SITE_URL` to the final HTTPS Radhika production origin and deploy it before requesting indexing.
2. Prepare permanent 301 redirects from every old-domain URL to its closest matching page on the new domain. Preserve useful path and query parameters where appropriate.
3. Keep page paths stable where possible; update canonical URLs, Open Graph URLs and sitemap URLs from the shared `SITE_URL` source.
4. Verify the new domain in Google Search Console and Bing Webmaster Tools, submit the new sitemap, and use Google's Change of Address workflow when its eligibility requirements are met.
5. Keep redirects and the old domain active for at least a year, monitor crawl and indexing reports, and fix broken internal links.
6. Re-check structured data, robots, sitemap, analytics and the Google verification method on the final domain.
