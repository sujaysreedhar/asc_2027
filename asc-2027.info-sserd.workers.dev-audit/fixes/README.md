# Ready-to-Paste Fix Kit: Astro Space Camp 2027

Audit of https://asc-2027.info-sserd.workers.dev/ (pre-launch staging of www.astrospacecamp.com), 2026-12-07.
Every value in these files comes from `src/content/camp.config.ts`, the live staging HTML, or a live HTTP check.
Anything not verified is listed under **TO CONFIRM** and kept out of the live snippets.

## Files and where they go

| # | File | Goes into | Impact | Effort | Ready? |
|---|------|-----------|--------|--------|--------|
| 1 | `07-cloudflare-host-config.md` | Cloudflare dashboard: 404 handling, staging lock, pages.dev 301, cutover steps | Critical | Low | Yes (steps) |
| 2 | `06-headers-additions.txt` | Append to `public/_headers` | High (perf) / Medium (security) | Low | Yes |
| 3 | `04-titles-and-descriptions.csv` | `site.title` / `site.description` in `src/content/camp.config.ts`; day-camp head in `src/content/render.ts` (`renderDayCampHead`) | Medium | Low | Yes (homepage drops the unverified "longest-running") |
| 4 | `01-organization-schema.jsonld` | Merge the `WebSite` node into the `@graph` in `renderHead` (`src/content/render.ts:749`, `const graph = ...`) | Medium | Low | Partly: add `sameAs` once URLs are confirmed |
| 5 | `02-event-schema.jsonld` | Reference for the Event nodes in `renderHead` (`render.ts` ~L693-720): adds `@id` + `url`, uses date-only dates instead of the hard-coded 09:00/17:00 | Medium | Low | Partly: keep `offers` from render.ts once fees are signed off |
| 6 | `03-daycamp-schema.jsonld` | New `<script type="application/ld+json">` in `renderDayCampHead` (`render.ts` ~L808-831) | Low | Low | Yes |
| 7 | `sitemap.xml` | Replace `public/sitemap.xml` at launch (drops `changefreq`; fill in `lastmod`) | Low | Low | No: lastmod TO CONFIRM |
| 8 | `05-copy-and-offsite.md` | FAQ answers in `camp.config.ts` + text for sserd.org, genex.space, Facebook and listing sites | High | Medium | Partly: see TO CONFIRM |
| 9 | `03-robots.txt` | Optional replacement for `public/robots.txt` (adds a Content-Signal AI-use preference) | Info | Low | Optional: your policy choice |
| 10 | `03-llms.txt` | Optional `public/llms.txt`, only after launch | Info | Low | Optional |

## Deployment checklist

**Before launch (staging)**
1. [ ] Cloudflare: `not_found_handling = "404-page"` (07 §1). Check that `/this-does-not-exist` returns **404**.
2. [ ] Cloudflare Access on the workers.dev host (07 §2).
3. [ ] Replace the registration link (`links.register`, `camp.config.ts:379`). It currently opens a Zoho form named **`Testing`**. Check the form's real name and that submissions reach the team.
4. [ ] Append `06-headers-additions.txt` to `public/_headers`, deploy to staging, run the verify commands in that file.
5. [ ] Apply the title/description rows from `04-titles-and-descriptions.csv`.
6. [ ] Fill in the FAQ answers parents need (supervision, ratio, accommodation, medical, phones, pickup, refund) and set `confirmed: true` only once organisers sign off. 8 of 11 are unconfirmed today.
7. [ ] /day-camp/: add what is known (format, ages, Bengaluru, waitlist) to ~250+ words, **or** add `<meta name="robots" content="noindex">` and drop it from the sitemap until details exist.
8. [ ] Schema: merge the WebSite node, the Event `@id`/`url`, and the Day Camp breadcrumb. Validate at https://validator.schema.org and the Rich Results Test.

**Launch day**
9. [ ] Cut over www.astrospacecamp.com to the 2027 Worker (07 §4). Check that `/sitemap.xml` returns 200.
10. [ ] 301 `astrospacecamp.pages.dev` to `https://www.astrospacecamp.com/` (07 §3).
11. [ ] Search Console + Bing Webmaster: verify the property, submit the sitemap, request indexing.

**Week 1-4 after launch**
12. [ ] Update sserd.org, genex.space, Facebook and listing sites (Scholastic World, School NoticeBard, YourStory) with the 2027 facts and link (text in `05-copy-and-offsite.md`).
13. [ ] Add `sameAs` to both Organization nodes once the official profile URLs are confirmed.
14. [ ] Optional: `_redirects` for 301s on `/day-camp` and `/index.html` (07 §5), `llms.txt`, Content-Signal.

## TO CONFIRM (kept out of live snippets)

- **Fees:** the config publishes INR 48,000 (early bird) and 50,000 (regular) for both tracks, and they are live in the page and in Offer schema. The config comment says to keep them null until the organisers sign off. Confirm they are final.
- **Registration form:** the Zoho form URL contains `/form/Testing/`. Is it the production form?
- **Offer `validFrom`:** when registration opens.
- **Daily times:** `render.ts` hard-codes 09:00-17:00 Event times and `typicalAgeRange: '12-18'`. Neither is in the config.
- **Venue coordinates:** to 5+ decimals (now 12.91, 77.64, about 1 km precision). Take them from Google Maps for Genex Space.
- **Claims:** "India's longest-running" (meta description), "ISRO educational content partner" (Genex Space), "ISRO Space Tutor" (SSERD), "2,000+ students". Link each to evidence or soften it.
- **Parent FAQ facts:** accommodation, supervision ratio, medical support, phone policy, pickup/drop, refund policy.
- **Official profile URLs for `sameAs`:** Facebook `https://www.facebook.com/astrospacecamp.sserd/` (in config), plus YouTube, Instagram, LinkedIn, and a Google Business Profile if one exists.
- **Past venue wording:** how to describe the move from Kuppam (Agastya, 2026) to Bengaluru, and whether Agastya is still a partner.
- **Sitemap `lastmod`** dates.
- **Cloudflare account access** for the `astrospacecamp` Pages project.
