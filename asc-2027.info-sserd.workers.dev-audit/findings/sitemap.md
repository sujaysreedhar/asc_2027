# Sitemap audit: asc-2027.info-sserd.workers.dev (staging), 2026-12-07
Score: 62/100 (staging-valid file, launch blockers outside the file itself)

## Validation
| Check | Result |
|---|---|
| /sitemap.xml reachable, valid urlset XML | PASS (200 application/xml, 2 URLs) |
| <=50,000 URLs / 50 MiB | PASS (2 URLs) |
| Duplicates / invalid locs | PASS |
| Deprecated tags | INFO: changefreq=weekly on both URLs (ignored by Google); no priority |
| lastmod | LOW: absent on both URLs |
| Locs match crawled pages | PASS in path terms: / and /day-camp/ = the 2 crawled pages; uncrawled_sitemap_urls=[], orphans=[] |
| Locs host vs serving host | MEDIUM (staging): all locs are www.astrospacecamp.com while file is served from workers.dev. Intentional pre-launch; Google ignores cross-host sitemap URLs unless host ownership is proven. Fine only if staging is not meant to be indexed |
| Sitemap in robots.txt | HIGH (launch): points to https://www.astrospacecamp.com/sitemap.xml, currently 404 (old 2026 site live there). Checker flagged cross_host |
| URL status of locs | Not checkable as-is: www.astrospacecamp.com/ serves the OLD 2026 site; /day-camp/ not verified live there |

## Findings
1. HIGH (launch blocker, sequencing): robots.txt Sitemap line and sitemap.xml are correct for production but the production host serves the 2026 site and 404s the sitemap. This resolves itself at cutover; the risk is cutover without verifying it. Post-launch check: https://www.astrospacecamp.com/sitemap.xml returns 200 application/xml and lists only 2027 URLs.
2. MEDIUM: 2026 canonical is non-www (astrospacecamp.com, 301 to www) while 2027 uses www. Make sure old canonical/redirect settings are gone at launch so sitemap, canonical, og:url and final URL are one host (www, trailing slash).
3. MEDIUM: soft 404. /sitemap_index.xml, /sitemap-index.xml, /wp-sitemap.xml and any unknown path return 200 text/html (homepage) on staging. The discovery tool correctly rejected them (DOCTYPE). Not a sitemap validity problem, but crawlers may treat them as duplicate homepage URLs and Search Console reports "Submitted/Indexed soft 404" risk. Fix at the host (Cloudflare Workers assets config `not_found_handling = "404-page"` so repo-built 404.html with noindex is served with status 404, not single-page-application fallback). Not fixable in sitemap.xml.
4. LOW: lastmod missing. Add real lastmod (fixes/sitemap.xml has TO CONFIRM placeholders). With 2 URLs the benefit is small, but accurate lastmod is the only sitemap signal Google uses.
5. INFO: remove changefreq (ignored).
6. INFO: 307 on /day-camp and /index.html to canonical slash forms; sitemap uses the final slash URLs, correct. Prefer 301 for permanence.
7. Image sitemap: OPTIONAL, low priority. Homepage has ~76 imgs, 137 distinct /photos/ references (2026 camp photos, 800/1600 webp pairs), all in plain <img>/links and discoverable via HTML crawl. Google deprecated nothing here but an image extension (<image:image><image:loc>) on the homepage entry only helps discovery of images not in the rendered HTML (lightbox/viewer-loaded ones). Add only the 1600w versions of gallery photos; no captions/titles tags (deprecated). Priority: after alt text fix (3 images missing alt). Do not list 2026 photos as 2027 camp content without context.
8. Location/doorway gates: N/A (2 pages).

## Launch requirements for www.astrospacecamp.com
- Serve /sitemap.xml 200 application/xml; urlset with / and /day-camp/ (absolute https://www... with trailing slash), real lastmod, no changefreq/priority.
- robots.txt on production keeps `Sitemap: https://www.astrospacecamp.com/sitemap.xml`; keep Allow all; drop staging/old rules.
- Remove or 301 any 2026-only URLs; submit sitemap in Search Console (www property or domain property) and Bing.
- Real 404 status for unknown paths and sitemap_index-style probes.
- Keep staging out of the index after launch (noindex or Access protection) since canonical already points to production.
- When new pages are added (e.g. Day Camp details, gallery/viewer page, /credits.txt excluded), add them; do not list noindex or redirected URLs.

Fix file: F:/reactapps/GenexSpace/asc_2027/asc-2027.info-sserd.workers.dev-audit/fixes/sitemap.xml (apply to public/sitemap.xml at launch).
