# Backlinks (Tier 0: Common Crawl + verify crawler only)
Date 2026-12-07. Sources: Common Crawl web graph, release cc-main-2026-sep-oct-nov (domain-level, confidence 0.50). No Moz/Bing/DataForSEO/KWE.
Health score: INSUFFICIENT DATA (fewer than 4 scoring factors have data). No numeric score issued.

| Domain | In CC graph | PageRank rank | Harmonic centrality rank | Hosts |
|---|---|---|---|---|
| asc-2027.info-sserd.workers.dev (staging) | No | - | - | - |
| astrospacecamp.com (production) | Yes | 40,781,330 | 3,995,251 | 2 |
| sserd.org (organiser) | Yes | 1,165,175 | 6,045,226 | 12 |
| genex.space (organiser) | not measured: CC lookup timed out | - | - | - |

Raw values: astrospacecamp.com PR 3.77e-09, HC 14,154,615; sserd.org PR 3.02e-08, HC 13,927,486. Ranks are global ordinal positions, not DA. No referring-domain counts, anchors, spam or velocity are measurable at this tier. Nothing here is a DA/PA estimate.

## Findings
- High: All existing link equity sits on astrospacecamp.com (the old 2026 site). The staging host has none, and its canonical/sitemap already point to https://www.astrospacecamp.com/. At launch, keep the www host, `/` and `/day-camp/`, and 301 any old 2026 URLs that disappear (the old site is a ~3 KB shell, so enumerate its URLs from the sitemap/Search Console before cutover). Do not let workers.dev be indexed or linked from anywhere. Fix location: host/redirect config (Cloudflare), `public/_headers` or a `_redirects` file.
- Medium: Organiser domains verified from the homepage outbound links: https://genex.space and https://sserd.org. sserd.org is in the CC graph (12 hosts), so a link from it to the camp is the strongest available asset. Confirm on-site that both link to www.astrospacecamp.com, which is not verified here (TO CONFIRM).
- Low: Homepage outbound links are only organisers, YouTube, WhatsApp, Google Maps and a Zoho form. Nothing suspicious.
- Info: Common Crawl is quarterly and coarse. Use Google Search Console Links and Bing Webmaster Tools on the production property after launch for real referring-domain data.

## Link-earning opportunities (student camp)
1. sserd.org and genex.space: dedicated camp page plus homepage link (anchor "Astro Space Camp 2027").
2. Partner/venue pages: any institutions behind the 2026 camp (Agastya International Foundation was the 2026 venue) if they listed it. TO CONFIRM.
3. Schools in Bengaluru (Grades 7-12): circular/notice-board pages, science-club pages, parent newsletters.
4. Astronomy clubs and societies (e.g. Bangalore Astronomical Society, Astronomical Society of India, Jawaharlal Nehru Planetarium): events listings.
5. Education/event directories and camp listings (India summer/residential camp directories, local Bengaluru event calendars, Eventbrite-style pages).
6. Alumni and parent testimonials/blog posts, student press, YouTube video descriptions linking to the site (the site has 3 YouTube videos).
7. Local media and STEM/space outreach newsletters; Wikipedia-style resource lists for space education.
Avoid paid or bulk directory links.

## Not done
Validator not run (no Tier 1+ data to validate). genex.space CC lookup timed out.
