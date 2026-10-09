# Bergstone Keramiksan — Hard SEO Audit

Audit date: 9 October 2026  
Website: https://www.keramiksan.de  
Scope: technical SEO, crawl/indexation, metadata, content quality, local/entity signals, Search Console visibility, structured data and performance.

## Executive summary

The deployed Next.js site is visually strong, fully server-rendered and internally well linked, but the first production version launched without a sitemap, robots file, canonicals or structured data. It also exposed 150 extremely thin product URLs to indexing. Search Console is newly verified and still processing, so clicks, impressions, CTR, average position and query/page rows are not yet available.

The implementation accompanying this report fixes the urgent technical risks: sitemap and robots, self-referencing canonicals, concise metadata, Open Graph/Twitter metadata, WebSite and breadcrumb structured data, temporary `noindex,follow` on thin products and legal pages, a focused tile listing, security headers and LCP image delivery.

## Scores

| Area | Baseline | After this implementation |
|---|---:|---:|
| Crawlability/indexability | 33/100 | 88/100 |
| Technical SEO | 42/100 | 82/100 |
| Content quality | 44/100 | 52/100 |
| E-E-A-T | 48/100 | 48/100 |
| AI citation readiness | 43/100 | 55/100 |

The post-fix scores are implementation estimates pending a fresh live crawl and Search Console processing.

## Search Console and current visibility

- Property: `sc-domain:keramiksan.de`
- Performance range inspected: last 3 months
- Search Console status: **Processing data, please check again in a day or so**
- Query, page, click, impression, CTR and position data: unavailable, not confirmed as zero
- Page indexing report: also processing
- Submitted sitemaps at audit time: 0
- Search spot-check: Google still surfaced the old WordPress homepage title, **“Keramik Mannheim – Keramiksan”**, with stale copy
- Broad local searches favored established competitors and directories; exact neutral rank positions cannot be claimed before GSC has data

## Technical findings

### Fixed

- `/robots.txt` and `/sitemap.xml` previously returned 404.
- All crawled pages previously lacked a canonical.
- Query-filter variants such as `/fliesen?art=...` had no consolidation signal.
- No JSON-LD existed.
- 150 product pages were indexable despite minimal content.
- 153 of 166 audited titles exceeded 60 characters; 43 descriptions exceeded 160 characters.
- Legal pages inherited the homepage description.
- The homepage hero image was hidden until client-side readiness, delaying mobile LCP.
- The initial `/fliesen` HTML included 96 provisional worktops and repeated “Arbeitsplatte” about 98 times.
- Basic response security headers were absent.

### Current implementation

- A 14-URL sitemap contains only strong landing and article pages.
- All indexable pages emit a self-referencing canonical.
- Thin product URLs and legal pages emit `noindex,follow` and are excluded from the sitemap.
- `/fliesen` server-rendered HTML now contains the 54 genuine tile cards, not the 96 provisional worktops.
- Metadata is query-first and generally 36–54 characters on core pages, with descriptions generally 111–157 characters.
- WebSite schema is global; service and article pages include BreadcrumbList schema.
- Open Graph and Twitter card metadata are present.
- Hero images now use responsive WebP sources and remain visible before hydration.
- Header/footer brand assets were resized and converted to WebP.
- Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`.
- Added `llms.txt` with concise business and navigation facts.

## Content and index-quality findings

### Critical thin-content issue

The catalogue generates 150 detail pages:

- 54 named ceramic tiles with roughly 59 words of primary content each
- 96 placeholder worktops named `Arbeitsplatte 01` through `Arbeitsplatte 96`, with roughly 38 words each

All 150 now remain available to customers but are temporarily `noindex,follow`. They should only be re-indexed individually after adding verified names, manufacturer/collection, material, dimensions, thickness, finish, use cases, care notes, availability and unique copy. Technical properties must not be invented.

### Stronger pages

- Homepage: good breadth, clear showroom and contact paths.
- Service pages: strong UX but only about 323–371 words; need more evidence, scope and local detail.
- Six blog posts: readable and correctly aligned to user intent, but need authors, dates, sources, comparison tables and first-hand evidence.
- Contact page: useful conversion paths; entity consistency still needs confirmation.

## Local SEO and entity risk

Do not publish LocalBusiness/Organization schema until the current legal operator is confirmed. The website legal notice identifies Keramiksan GmbH, HRB 68610, while current third-party register aggregators report a 2026 liquidation/address change and one directory names a different operator at the showroom address. The official Handelsregister record and client documentation must be treated as authoritative.

Also reconcile these citations after confirmation:

- old vs current email address
- Saturday opening hours
- current legal name and representative
- Google Business Profile, Facebook, Instagram, TikTok and local directories
- external listing that advertises tile installation while the website does not

This is the main unresolved trust/E-E-A-T issue.

## Performance

Public PageSpeed report captured 9 October 2026:

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 84 | 94 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1.2 s | 0.3 s |
| LCP | 4.5 s | 1.6 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |

There is no CrUX field data yet. The primary fix shipped here is immediate LCP-image visibility plus smaller WebP hero/logo assets. Re-run PageSpeed after production cache has warmed.

## Keyword opportunities

High-value local clusters for future content:

- Fliesen kaufen Ludwigshafen
- Fliesenhandel / Fliesenausstellung Ludwigshafen
- Wandfliesen, Bodenfliesen and Großformate Ludwigshafen
- Küchenarbeitsplatte nach Maß Ludwigshafen
- Quarz-, Keramik- and Naturstein-Arbeitsplatten Ludwigshafen
- Arbeitsplatten-Aufmaß and Montage Ludwigshafen

Mannheim should remain a secondary service-area signal. Do not create thin city-swapped landing pages.

## Verification completed

- ESLint: passed
- Next.js production build: passed
- 172 static pages/routes generated
- Local `/robots.txt`: 200
- Local `/sitemap.xml`: 200 with 14 URLs
- Canonicals: present on sampled core, service, article, product and legal pages
- Product/legal `noindex`: present
- Security headers: present
- `/fliesen` initial HTML: 54 tile detail links, 0 provisional worktop detail links

## Remaining dependencies

1. Confirm the current legal entity/operator from official documentation.
2. Replace provisional worktop names and add verified product facts.
3. Add real team biographies, credentials and completed-project case studies.
4. Add real article publish/update dates and authors before BlogPosting schema.
5. Restore or redirect valuable old WordPress URLs based on a verified legacy URL export.
6. Re-run GSC after processing completes and prioritize queries with high impressions, positions 4–20 and weak CTR.

