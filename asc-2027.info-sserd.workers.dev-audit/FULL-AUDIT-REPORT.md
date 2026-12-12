# SEO Audit: Astro Space Camp 2027 (pre-launch)

**Audited URL:** https://asc-2027.info-sserd.workers.dev/ (staging)  
**Launch domain:** https://www.astrospacecamp.com/ (still serving the 2026 site)  
**Date:** 2026-12-07 · **Pages:** 2 (`/`, `/day-camp/`) · **Business type:** education / event, a residential space camp at a Bengaluru venue

## 1. Executive verdict

**SEO Health Score: 68/100** (weighted 67.9).

The 2027 site itself is well built. Every word is in static HTML, the structured data is rich and valid, layout is stable and the images are well handled. What holds it back is everything around the page: search engines and AI assistants currently describe the camp using three older hosts (the 2025 site on `astrospacecamp.pages.dev`, the 2026 site on www, and 2022-2026 listings) with the Kuppam/Agastya venue and past dates, and the hosting setup answers every unknown URL with a copy of the homepage. Inside the page, parents cannot yet find the answers that decide a residential booking for a child (supervision, accommodation, medical care, refunds), and the Register button opens a Zoho form named `Testing`.

**Single biggest lever:** a clean cutover. Serve real 404s, lock the staging host, point www at the 2027 build, 301 the pages.dev host, then update the organiser and listing pages so every source tells the 2027 story.

**Top 3 blockers**
1. **Stale brand footprint.** No 2027 fact is indexed anywhere. Brand and Bengaluru searches surface `astrospacecamp.pages.dev` (2025) and old listings. Fix at launch (Hosting/DNS + Off-Site).
2. **Soft 404 + indexable staging.** Unknown paths return 200 with the homepage; the workers.dev host is open to crawlers. Fix in Cloudflare before launch.
3. **Trust and conversion gaps.** 8 of 11 parent FAQ answers are "to be confirmed", there are no testimonials or named staff, and registration goes to a form named `Testing`.

## 2. Coverage and data limitations

| Item | Value |
|---|---|
| Pages crawled / HTML pages | 2 / 2 (crawl complete, 0 errors, not truncated) |
| Sitemap URLs | 2 (staging sitemap valid; production sitemap 404 until cutover) |
| Live tools used | render_page, crawl_site, sitemap_discovery, transport_check, page_checks, content_quality, metadata_template, agentic_check, Lighthouse 13.5 (lab), Playwright screenshots, Common Crawl web graph, WebSearch, repo source |
| Unavailable | Google Search Console, GA4, CrUX / PageSpeed API (no key), DataForSEO, Moz, Bing Webmaster, Matomo, PostHog, Lighthouse Agentic Browsing (PSI quota) |
| Consequences | No traffic, indexation or field Core Web Vitals; performance is lab-only; keyword volumes and rankings are unmeasured (null); PAA questions are inferred |
| Scope note | This is a pre-launch audit. Cross-host issues are scored as launch risks because the 2027 site is meant to replace the 2026 one on www |

## 3. Weighted score breakdown

| Category | Weight | Score | Weighted | Top takeaway |
|---|---:|---:|---:|---|
| Technical SEO | 22% | 62 | 13.64 | Soft 404 on every unknown URL; staging and pages.dev hosts indexable |
| Content Quality | 23% | 68 | 15.64 | Strong programme copy; parent-safety answers and proof (testimonials, team) missing |
| On-Page SEO | 20% | 66 | 13.20 | Title 89 / description 280 chars; H1 has no topic or place words |
| Schema / Structured Data | 10% | 68 | 6.80 | Valid graph; Offers point to the 'Testing' form; no schema on /day-camp/ |
| Performance (CWV) | 10% | 72 | 7.20 | CLS ~0; photos uncached; INP risk from scroll + 3D scene (lab) |
| AI Search Readiness | 10% | 72 | 7.20 | Crawlable and well marked up; off-site facts stale, no sameAs |
| Images | 5% | 85 | 4.25 | Alt, dimensions, srcset, lazy-load and WebP/AVIF all in place |
| **Total** | 100% | | **67.9** | |

Supplementary (not in the health score): Local SEO 44, Sitemap 62, Search experience (SXO) gap 68, Visual/mobile 82, Agent UX 100, Backlinks: insufficient data (tier 0).

## 4. Keyword opportunities and parent questions

*Data source: WebSearch (zero-paid-tool fallback). Monthly search volume, difficulty and positions are unmeasured (no GSC or paid keyword tool); autocomplete not used (no consent).*

| # | Keyword | Intent | Est. difficulty | Opportunity | Target | Recommended action |
|---|---|---|---|---|---|---|
| 1 | astro space camp | navigational/brand | low | high | / | Launch on www.astrospacecamp.com and 301 or canonicalise legacy hosts/listings |
| 2 | astro space camp 2027 | navigational | low | high | / | Keep '2027' in title/H1; update listings |
| 3 | astro space camp bangalore | navigational/local | low | high | / | Own this query: venue/HSR Layout copy, Event+Place schema |
| 4 | space camp for kids in bengaluru | commercial | medium | high | / | Add 'Bengaluru' to H1/lead, venue section |
| 5 | space camp in india for school students | commercial | medium | high | / | Lead with verified facts ('residential space camp for Grades 7-12, since 2017, 11th year'); add a short comparison block. Do not use 'longest-running' unless substantiated |
| 6 | residential space camp india grades 7-12 | commercial | low | high | / | Keep grades 7-12 in H1, meta, FAQ |
| 7 | summer space camp bangalore 2027 | commercial | medium | high | / | Dates are confirmed (23 Apr-1 May, 25 Jun-3 Jul 2027): state both in one FAQ sentence and the meta description |
| 8 | astronomy camp for school students bangalore | commercial | medium | medium | / | Add astronomy/night-sky section (exists as H2 topic) |
| 9 | rocket workshop for students bangalore | commercial | medium | medium | / | Expand Rockets section with hands-on specifics |
| 10 | aeromodelling aircraft camp for students india | commercial | medium | medium | / | Surface aircraft activities in a section |
| 11 | satellite building workshop for school students india | commercial | medium | medium | / | Expand Satellites section; add outcomes |
| 12 | space camp for kids grades 3-6 bangalore | commercial | medium | high | /day-camp/ | Fill /day-camp/ (dates, fee, schedule, FAQ) before indexing |
| 13 | day camp space science bangalore | commercial | medium | high | /day-camp/ | Add real details; link from home |
| 14 | space camp for 9 to 12 year olds india | commercial | medium | medium | /day-camp/ | Mention age/grade mapping on /day-camp/ |
| 15 | space camp fees india | commercial/transactional | low | high | / | Fees are already published (INR 48,000 early bird / 50,000 regular): add what the fee includes, payment steps and the refund policy; keep Offer schema |
| 16 | astro space camp registration | transactional | low | high | / | Clear registration CTA/steps |
| 17 | is residential space camp safe for kids | informational | low | high | / | Add safety/supervision/medical/parent-contact FAQ (TO CONFIRM facts) |
| 18 | space camp vs nasa space camp india | informational/commercial | low | medium | / | FAQ answer: why an India-based camp; no spoke page needed |
| 19 | isro yuvika alternative | informational | low | low | / | FAQ/comparison row; link to official YUVIKA only if desired |
| 20 | space camp bengaluru hsr layout | navigational/local | low | medium | / | Add address, map, nearby transport; Google Business Profile (TO CONFIRM) |
| 21 | space camp certificate and what students learn | informational | low | medium | / | Add outcomes/what's included section |
| 22 | space camp for grades 7-12 age eligibility | informational | low | medium | / | Eligibility FAQ; clarify Grades 7-12 vs 3-6 split |

**Parent questions** (Question-mining fallback (live Google PAA box hidden in WebSearch); all `inferred_question`)

| Question | Funnel | Answered on site? |
|---|---|---|
| How much does a space camp in India cost? | decision | Yes |
| Which is the best space camp in India for school students? | consideration | **No** |
| Is a residential space camp safe for my child? | consideration | **No** |
| What is the age or grade eligibility for Astro Space Camp? | awareness | Yes |
| What will my child learn at a space camp? | awareness | Yes |
| Where is Astro Space Camp 2027 held and how do I reach it? | awareness | Yes |
| What are the 2027 dates and how do I register? | decision | Yes |
| Is there a space camp for younger kids (grades 3-6)? | consideration | Yes |
| What should my child pack, and what are the food and accommodation arrangements? | awareness | **No** |
| Do parents get to talk to or visit their child during the camp? | awareness | **No** |
| Is the camp certificate recognised / do students get a certificate? | awareness | **No** |
| Is there a day-camp option so my child does not stay overnight? | consideration | Yes |

## 5. Competitor snapshot and content gaps

*Selection: Organic results seen across 6 WebSearch queries (Bengaluru, India-wide, day-camp, cost, comparison); chosen for repeating across queries. Competitor facts are from search snippets and unverified.*

- **SPACE India (space-india.com)** (https://space-india.com/services/rwa/space-camp/): 5-day astronomy camp ages 5-14 in 3 age bands; ISRO-registered claim (unverified); also runs school/RWA formats; multiple landing pages by programme
- **Agastya International Foundation Astro Space Camp (older edition, hosted on astrospacecamp.pages.dev and third-party listings)** (https://astrospacecamp.pages.dev/bangalore): Same brand lineage as this site (2017+ SSERD). Old host and 2022-2025 listings still rank: duplicate-brand risk; separate /bangalore and /residential pages
- **Jawaharlal Nehru Planetarium (BASE) and IIA RESS** (https://www.deccanherald.com/india/karnataka/bengaluru/planetarium-announces-summer-science-workshops-extra-shows-for-children-3954521): Local, low-cost, short non-residential workshops for grades 3-11; strong news coverage; not a 9-day residential offer

| Dimension | Your site | Competitors | Edge |
|---|---|---|---|
| landing pages | rivals have programme/age-specific pages; target has 2 |  |  |
| depth | target home ~2,050 words, day-camp 101 words |  |  |
| proof | rivals cite ISRO registration/ press; target has videos and 2017+ history (verify) |  |  |
| pricing clarity | Fees shown (INR 48,000 early bird / 50,000 regular); inclusions and refund not stated | No rival seen with verified fees | Your site |
| schema | target has Event/Offer/FAQPage/VideoObject JSON-LD (per context); rivals unknown/unmeasured |  |  |
| tools/assets | target has video; none observed with parent guide |  |  |

**Content gap matrix**

| Gap | Type | Funnel | Priority | Effort | Format |
|---|---|---|---|---|---|
| What the fee includes, payment steps and refund policy | commercial | decision | High | Low | section + Offer schema on / |
| Parent safety, supervision, medical and communication policy | trust/informational | consideration | High | Low | FAQ block + section on / |
| /day-camp/ real content (dates, fee, schedule, age, FAQ) | commercial | consideration | High | Medium | expand page or noindex until ready |
| 2027 dates, timing and Bengaluru location (HSR Layout) near-term answer | local | decision | High | Low | hero/summary block + Event schema |
| Why this camp vs NASA Space Camp, ISRO YUVIKA, planetarium workshops | comparison | consideration | Medium | Low | comparison table in FAQ |
| Daily schedule / sample day and learning outcomes (aircraft, rockets, satellites, astronomy) | informational | consideration | Medium | Medium | schedule section on / |
| Alumni/2026 photo gallery and testimonials | proof | consideration | Medium | Low | section (verify consent) |
| Legacy hosts (pages.dev, old 2026 www site) duplicate brand | technical/brand | awareness | High | Low | 301/canonical at launch |

Hub-and-spoke content is **not** warranted yet: two pages with one intent each. Add sections and FAQ answers to `/`, and fill or noindex `/day-camp/`.

## 6. AI search, agent readiness and entity consistency

- **AI readiness score:** 72/100 · citability 78/100 · llms.txt: Missing (path soft-404s to homepage) · agentic: Unavailable (PSI quota 429); agent-UX heuristic 100/100
- **Crawlers:** robots.txt `User-agent: * Allow: /`. Search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Applebot) and training bots are allowed by default; spoofed AI user agents got HTTP 200, so no user-agent blocking was seen. Re-check Cloudflare AI Crawl Control on the production zone.
- **Agents** can read the dates, fees, eligibility and the Register/WhatsApp actions as named links (agent-UX heuristic 100/100, 0 unnamed controls).

**Search & Entity Grounding Check (WebSearch Proxy)**, tested 2026-12-07, recheck 2027-01-06. *Point-in-time directional snapshot via WebSearch; not a live assistant scrape. LLM answers vary by model, session and location.*

| Query | Type | Appeared | Your domain cited | Sources cited | Factual errors |
|---|---|---|---|---|---|
| space camp in Bangalore for students | category | partial | No | slideshare.net, astrospacecamp.pages.dev, scholasticworld.blogspot.com, school.noticebard.com | Agastya/Kuppam, no 2026/2027 schedule |
| residential space camp India 2027 | category | partial | No | iist.ac.in, isro.gov.in, astrospacecamp.pages.dev, scholasticworld.blogspot.com | 2025 Agastya dates; no 2027 |
| Astro Space Camp Genex Space | brand | yes | No | astrospacecamp.pages.dev, yourstory.com, sserd.org, isset.space | 2025 dates, Agastya campus |
| summer camp astronomy rocketry Bengaluru grades 7-12 | use-case | yes | No | scholasticworld.blogspot.com, slideshare.net, school.noticebard.com | 8-16 May 2026 dates, past |
| SSERD Astro Space Camp | brand | yes | No | sserd.org, astrospacecamp.pages.dev | 2025 dates; ISSET/NASA name noise |

**Off-site entity consistency**

| Surface | URL | Facts | Action |
|---|---|---|---|
| Legacy site | https://astrospacecamp.pages.dev/ | Stale | 2025 edition, Agastya/Kuppam; 301 to www at launch |
| Current production | https://www.astrospacecamp.com/ | Stale | 2026 edition (Kuppam, 22-28 Jun 2026); replaced at cutover |
| Facebook | https://www.facebook.com/astrospacecamp.sserd/ | Unchecked | Update About and pinned post with 2027 facts and link |
| Organiser | https://sserd.org | Stale | Cited for brand queries with 2025 dates; add a 2027 camp page linking to www |
| Organiser | https://genex.space | Unchecked | Add a camp page/link to www |
| Directory | https://scholasticworld.blogspot.com | Contradicts site | Lists 8-16 May 2026 in Bengaluru |

Contradictions observed: Venue Kuppam/Agastya vs HSR Layout Bengaluru; Dates 22-28 Jun 2026 vs 8-16 May 2026 vs 2025 vs 2027; Organiser Agastya vs Genex Space x SSERD; Grades 6-12 vs 7-12; ISSET London same-name event; www vs non-www canonical; www sitemap 404; astrospacecamp.pages.dev stale.

## 7. Top copy-paste fixes

Full files are in [`fixes/`](fixes/README.md). The checklist and every TO CONFIRM item are in `fixes/README.md`.

**1. Real 404s** (Cloudflare Workers static assets, `fixes/07-cloudflare-host-config.md` §1)
```toml
[assets]
not_found_handling = "404-page"
```
**2. Cache + security headers** (append to `public/_headers`, full block in `fixes/06-headers-additions.txt`)
```
/photos/*
  Cache-Control: public, max-age=604800
/brand/*
  Cache-Control: public, max-age=604800
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
```
**3. Shorter title and description** (`site.title` / `site.description` in `src/content/camp.config.ts`, from `fixes/04-titles-and-descriptions.csv`)
```
Astro Space Camp 2027 | 9-Day Residential Space Camp, Bengaluru
Residential space camp for Grades 7–12 at Genex Space, HSR Layout, Bengaluru. Build and launch rockets and CubeSats, fly an RC plane, study the night sky. Two 9-day batches.
```
**4. Registration link** (`src/content/camp.config.ts:379`): replace the `.../form/Testing/...` Zoho URL with the production form.

**5. Quotable dates answer** (Dates FAQ in `camp.config.ts`, from `fixes/05-copy-and-offsite.md`)
> Astro Space Camp 2027 has two confirmed batches for Grades 7-12, each nine days and eight nights: Batch 1 runs 23 April to 1 May 2027 and Batch 2 runs 25 June to 3 July 2027. Classes are held at Genex Space in HSR Layout, Bengaluru.

## 8. Findings by category

### Technical SEO (62/100)

**What works:** Content is static HTML (2,050 words without JS); no rendering gap (is_spa=false); TLS 1.3, valid certificate; viewport meta present; 1 H1 per page; Crawl complete: 2/2 pages, 0 errors; robots.txt and sitemap.xml valid; Built 404.html carries noindex; canonical/og:url consistently target https://www.astrospacecamp.com/.

- **[Critical] Soft 404: every unknown path returns 200 with the homepage** (Hosting/DNS, effort Low)  
  /this-does-not-exist, /404, /llms.txt, /sitemap_index.xml and /.well-known/* all return HTTP 200 with the full homepage HTML on the staging Worker. The repo builds 404.html, but the host serves index.html instead (SPA-style not_found_handling). Shipping this to www.astrospacecamp.com exposes unlimited duplicate homepages.  
  *Fix:* Set Workers static assets not_found_handling = "404-page" (fixes/07-cloudflare-host-config.md §1) before launch.  
  *Verify:* curl -s -o /dev/null -w '%{http_code}' https://<host>/this-does-not-exist returns 404; /day-camp/ still 200
- **[High] Staging host is indexable and canonicalises to a page with different content** (Hosting/DNS, effort Low)  
  asc-2027.info-sserd.workers.dev has no noindex/X-Robots-Tag and robots.txt allows all. Its canonical points to https://www.astrospacecamp.com/, which still serves the 2026 site (different title, venue and dates), so Google may ignore the canonical and index staging as a duplicate.  
  *Fix:* Enable Cloudflare Access on the workers.dev host now; disable workers.dev (workers_dev = false) after launch. Do not add noindex to public/_headers (ships to production).  
  *Verify:* Logged-out request to the workers.dev URL shows the Access login; site:asc-2027.info-sserd.workers.dev returns no results after 2-4 weeks
- **[High] Legacy astrospacecamp.pages.dev host serves the 2025 site, indexable** (Hosting/DNS, effort Low)  
  https://astrospacecamp.pages.dev/ returns 200 with 'AstroSpaceCamp 2025 - Best International Space and STEM summer Camp In India', no canonical, no noindex; /bangalore and /residential rank for brand and Bengaluru queries.  
  *Fix:* Account-level Bulk Redirect astrospacecamp.pages.dev -> https://www.astrospacecamp.com/ (301, include subdomains) at launch (fixes/07 §3).  
  *Verify:* curl -sI https://astrospacecamp.pages.dev/bangalore returns 301 to https://www.astrospacecamp.com/
- **[Medium] Production sitemap and robots target return 404 / old site until cutover** (Hosting/DNS, effort Low)  
  robots.txt Sitemap: https://www.astrospacecamp.com/sitemap.xml returns 404 today (old 2026 site). Self-resolves at cutover if the 2027 Worker takes over www.  
  *Fix:* At launch confirm /sitemap.xml returns 200 application/xml on www; submit it in Search Console and Bing Webmaster Tools; use fixes/sitemap.xml (no changefreq, real lastmod).  
  *Verify:* curl -sI https://www.astrospacecamp.com/sitemap.xml returns 200 application/xml
- **[Low] Temporary 307 redirects for /day-camp and /index.html** (Hosting/DNS, effort Low)  
  /day-camp -> /day-camp/ and /index.html -> / answer 307 (auto-trailing-slash). Internal links already use /day-camp/, so impact is small.  
  *Fix:* Optional public/_redirects with 301 rules (fixes/07 §5); test for loops on staging.  
  *Verify:* curl -sI https://<host>/day-camp shows 301
- **[Medium] No security headers on HTML responses** (Codebase/CMS, effort Low)  
  No HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options/frame-ancestors or Permissions-Policy; public/_headers only has cache rules. http:// on workers.dev does not redirect to https.  
  *Fix:* Append the /* block in fixes/06-headers-additions.txt to public/_headers; enable HSTS and Always Use HTTPS on the production zone.  
  *Verify:* curl -sI https://<host>/ shows nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy

### Content Quality (68/100)

**What works:** Clear, specific prose: content_quality.py overall 83, filler 0, AI-pattern 0; Detailed 9-day programme across aircraft, rockets, satellites and astronomy; ~60 real camp photos with descriptive alt text; 3 films; Dates, both batch cards, fees (INR 48,000 early bird / 50,000 regular) and the venue address are on the page; Metadata is hand-written (templated_ratio 0).

- **[High] Parent-safety answers are 'to be confirmed' on a residential camp for minors** (Codebase/CMS, effort Medium)  
  8 of 11 FAQ entries in camp.config.ts are confirmed:false: safety/who looks after students, accommodation, student-to-staff ratio, phones, illness/medical, refund and cancellation, packing, getting there. Refund currently says ask on WhatsApp before paying.  
  *Fix:* Get organiser sign-off and publish each answer (camp.config.ts faq), then set confirmed:true. Add a short 'Safety and supervision' section near the batch cards.  
  *Verify:* All 11 FAQ entries confirmed:true; FAQPage schema emits 11 Questions; no 'to be confirmed' strings on /
- **[High] Thin /day-camp/ page (101 words, details TBA)** (Codebase/CMS, effort Low)  
  /day-camp/ has an H1, one paragraph and a notify CTA; no dates, venue, fee, format or programme.  
  *Fix:* Add known facts (Grades 3-6, day format, Bengaluru, what kids will do, waitlist) to 250+ words, or noindex it and remove it from the sitemap until details exist.  
  *Verify:* Page has 250+ words of specific content, or returns noindex and is absent from sitemap.xml
- **[High] Thin proof of experience and authority** (Codebase/CMS, effort Medium)  
  testimonials is an empty array; no named camp director, instructors or speakers; contact.email is null. 'ISRO educational content partner' (Genex Space) and 'ISRO Space Tutor' (SSERD) appear without evidence; 'India's longest-running' is in the meta description but the config only supports 'since 2017, 11th year'; '2,000+ students' has no source.  
  *Fix:* Add 3-5 attributed testimonials from past campers/parents, a team section with names and roles, a contact email, and links to evidence for the ISRO roles; drop or substantiate 'longest-running'.  
  *Verify:* Homepage shows named team members, attributed quotes and an email; each ISRO claim links to a source
- **[High] Registration link opens a Zoho form named 'Testing'** (Codebase/CMS, effort Low)  
  links.register (camp.config.ts:379) and every Offer url point to forms.zohopublic.in/.../form/Testing/... . Parents see 'Testing' in the URL and it may be a test form.  
  *Fix:* Replace with the production registration form URL and test a submission end to end.  
  *Verify:* Register button URL no longer contains /form/Testing/; a test submission reaches the team inbox
- **[Info] Fees published while the config says to keep them null until sign-off** (Codebase/CMS, effort Low)  
  camp.config.ts:138-146 sets 48000/50000 for both tracks; the comment at :44 says keep both amounts null until organisers sign off. Live page and Offer schema publish them.  
  *Fix:* Confirm the amounts are final; if not, set them to null (the site then shows the pending message and publishes no price).  
  *Verify:* Organisers confirm the figures in writing

### On-Page SEO (66/100)

**What works:** One H1 per page; 9 H2 sections on the homepage; logical section order; Canonical, og:* and twitter:card present on both pages; og:image 1200x630 with alt; Internal links use the final /day-camp/ form; no broken internal links; 'Bengaluru' appears in the title, description, H2s, batch cards and FAQ.

- **[Medium] Homepage title (89 chars) and meta description (280 chars) truncate in results** (Codebase/CMS, effort Low)  
  Title 'Astro Space Camp 2027: rockets, satellites, aircraft & astronomy | Grades 7-12, Bengaluru' (89); description 280 chars and reused for og:description. Day-camp title 70 chars.  
  *Fix:* Use the rows in fixes/04-titles-and-descriptions.csv (homepage 62/~170 chars; day camp 46/~160).  
  *Verify:* View source shows the new title <= 65 chars and description <= 160-175 chars
- **[Medium] H1 has no topic, place or audience words** (Codebase/CMS, effort Low)  
  H1 is 'This is the sky your child will see on night one.' Brand, 'space camp', 'Bengaluru' and 'Grades 7-12' appear only in the eyebrow and chips.  
  *Fix:* Keep the emotive line but add a visually small keyword line inside the H1 or directly above it, e.g. 'Astro Space Camp 2027, a residential space camp in Bengaluru for Grades 7-12' (camp.config.ts hero copy).  
  *Verify:* H1 text contains 'space camp' and 'Bengaluru'
- **[Low] No 'Bangalore' spelling anywhere** (Codebase/CMS, effort Low)  
  Many parents search 'space camp Bangalore'; the site only uses 'Bengaluru'.  
  *Fix:* Add natural mentions such as 'Bengaluru (Bangalore)' in the venue copy and the 'Where is the camp' FAQ.  
  *Verify:* Page text contains 'Bangalore' at least once in visible copy

### Schema / Structured Data (68/100)

**What works:** One valid @graph: 2 Organization, 2 Event, FAQPage, 3 VideoObject; all @id references resolve; Events have startDate/endDate with +05:30, eventStatus, eventAttendanceMode, Place + PostalAddress, image and organizer; FAQPage only emits the 3 confirmed answers, matching visible content.

- **[High] Offers point to the 'Testing' Zoho form and publish unconfirmed fees** (Codebase/CMS, effort Low)  
  Every Offer url is the Zoho /form/Testing/ link; Offer prices 48000/50000 are emitted although the config comment says keep them null until sign-off.  
  *Fix:* Fix links.register; keep emitting Offers only when amounts are confirmed (render.ts already skips null amounts); add validFrom when registration opens.  
  *Verify:* Rich Results Test shows Event with Offer url = production form and correct price
- **[Medium] Hard-coded times and age range not backed by config** (Codebase/CMS, effort Low)  
  render.ts:697-698 adds T09:00/T17:00 to every Event; render.ts:717 sets typicalAgeRange '12-18'. Neither value exists in camp.config.ts.  
  *Fix:* Use date-only startDate/endDate (fixes/02-event-schema.jsonld) or add real times and age range to the config.  
  *Verify:* Event JSON-LD dates match config, no unsourced fields
- **[Medium] /day-camp/ has no structured data; no WebSite/WebPage/BreadcrumbList anywhere** (Codebase/CMS, effort Low)  
  Only the homepage has JSON-LD.  
  *Fix:* Add fixes/01 WebSite node to the homepage graph and fixes/03-daycamp-schema.jsonld (WebPage + BreadcrumbList) to renderDayCampHead.  
  *Verify:* validator.schema.org parses both pages without errors
- **[Low] Organizations lack sameAs, contactPoint and precise geo** (Codebase/CMS, effort Low)  
  No sameAs, telephone or contactPoint on Genex Space / SSERD; Event geo is 12.91, 77.64 (about 1 km precision); Events have no @id/url.  
  *Fix:* Add sameAs (Facebook in config + confirmed profiles), contactPoint with +91 9187099707, 5-decimal venue coordinates, and Event @id/url (fixes/02).  
  *Verify:* Organization nodes show sameAs and contactPoint
- **[Info] FAQPage rich results retired by Google (2026-05-07)** (Codebase/CMS, effort Low)  
  FAQPage no longer produces a Google SERP feature for any site. Keep it; no removal needed.  
  *Fix:* No action.  
  *Verify:* n/a

### Performance (CWV) (72/100)

**What works:** Lab CLS 0.006 mobile / 0.0004 desktop; images carry width/height; Only render-blocking resource is 11.7 KB CSS; JS deferred; fonts preloaded and immutable-cached; ~330 KB before the 3D scene; the 233 KB (gzip) Three.js chunk, star data and Milky Way load after first paint; Lighthouse 13.5 mobile (lab): / 69, /day-camp/ 96.

- **[High] Gallery photos, brand images and OG image are not cached** (Codebase/CMS, effort Low)  
  /photos/*, /brand/*, /favicon.svg and /og.jpg return max-age=0, must-revalidate, so ~40 photos (75-170 KB each) revalidate every visit.  
  *Fix:* Append the cache rules in fixes/06-headers-additions.txt to public/_headers (7-day cache; file names are not hashed).  
  *Verify:* curl -sI .../photos/rocket-launch-1600.webp shows max-age=604800
- **[Medium] INP risk from scroll animations and 3D scene (lab, unmeasured field)** (Codebase/CMS, effort Medium)  
  Throttled mobile lab run: ~65 long tasks of 50-120 ms during scroll plus a 2.2 s task at scene init (inflated by software GL). No field INP (no CrUX key).  
  *Fix:* Pause the sky render loop when the hero is off-screen (src/sky/scene.ts), yield during init (src/sky/boot.ts), and check ScrollTrigger/Lenis work in src/motion/sections.ts; cap DPR/star count on mobile.  
  *Verify:* Real-device Chrome DevTools Performance shows no task > 200 ms during scroll; CrUX INP < 200 ms after launch
- **[Medium] First-visit preloader holds users 3-6 s** (Codebase/CMS, effort Low)  
  src/motion/preloader.ts runs min 1.2 s / max 4 s plus a ~2 s outro. LCP element (H1) is in the DOM, so crawlers are unaffected, but real users wait.  
  *Fix:* Shorten MIN_MS and the outro, or allow tap-to-skip.  
  *Verify:* First-visit screenshot at 1.5 s shows the H1 and Register button
- **[Low] Hidden batch-2 poster fetched eagerly; phones get 1600w gallery images** (Codebase/CMS, effort Low)  
  ~37 KB poster for the non-selected batch loads at start (render.ts ~L192); gallery srcset has no tier below 800w and sizes favour 1600w on phones.  
  *Fix:* loading=lazy on the hidden poster; add a 480w/640w srcset tier or tighter sizes.  
  *Verify:* Mobile network panel shows no batch-2 poster until switched; gallery images <= 800w on a 390 px phone

### AI Search Readiness (72/100)

**What works:** robots.txt allows all crawlers; spoofed OAI-SearchBot/ClaudeBot/PerplexityBot requests return 200; Static HTML, 11-question FAQ, Event/Offer/Place/VideoObject JSON-LD; agent-UX heuristic 100/100 (0 unnamed interactive elements); Dates, fees, eligibility and the Register/WhatsApp actions are reachable as named links.

- **[High] Assistants and search cite stale hosts with contradictory facts** (Off-Site Accounts, effort Medium)  
  In 5 WebSearch-proxy queries the brand domain was never cited; sources were astrospacecamp.pages.dev, scholasticworld.blogspot.com, school.noticebard.com, slideshare.net, sserd.org, yourstory.com, all with 2025/2026 dates and the Agastya/Kuppam venue.  
  *Fix:* Cut over www, 301 pages.dev, and update the off-site listings with the text in fixes/05-copy-and-offsite.md.  
  *Verify:* Re-run the 5 queries on 2027-01-06: www.astrospacecamp.com cited and 2027 dates shown
- **[High] No sameAs links tying the brand to its profiles** (Codebase/CMS, effort Low)  
  Organization JSON-LD has no sameAs; only a Facebook URL is configured.  
  *Fix:* Add sameAs for confirmed profiles (Facebook, YouTube, sserd.org, genex.space, GBP if any) in render.ts.  
  *Verify:* Organization nodes list sameAs URLs that resolve
- **[Medium] Key facts are not stated in one quotable sentence** (Codebase/CMS, effort Low)  
  Dates and venue are spread across batch cards; the Dates FAQ says 'see the batch cards'.  
  *Fix:* Use the Dates/Where FAQ answers in fixes/05-copy-and-offsite.md (one sentence each with dates, venue, grades).  
  *Verify:* FAQ answer text contains both batch date ranges and 'HSR Layout, Bengaluru'
- **[Low] llms.txt and discovery paths soft-404** (Hosting/DNS, effort Low)  
  /llms.txt and /.well-known/* return the homepage with 200 (same root cause as the soft 404). llms.txt is optional.  
  *Fix:* Fix 404 handling; optionally add fixes/03-llms.txt after launch.  
  *Verify:* /llms.txt returns 404 or the real file

### Images (85/100)

**What works:** 76 <img> tags: all have an alt attribute (6 intentionally empty for decorative/preloader/poster images), width and height; 71 use srcset; 72 load lazily; 70 WebP + AVIF hero poster with portrait variant.

- **[Low] Image caching and mobile sizing** (Codebase/CMS, effort Low)  
  Photos are not cached (see Performance) and phones receive 1600w gallery images.  
  *Fix:* Apply fixes/06 cache rules; add a smaller srcset tier.  
  *Verify:* Cache-Control on /photos/* is max-age=604800

### Supplementary

- **Local SEO (44/100, free tier only):** The venue address is identical in text, the Maps link and the schema. But there is no Google Business Profile evidence, the phone appears only inside wa.me links (not as visible text or in schema), "Bangalore" never appears, and the old Kuppam venue is still live on www. Add the phone and `contactPoint` to schema, a visible phone number, and "Bengaluru (Bangalore)". Check (search only) whether Genex Space has a Business Profile and add it to `sameAs`.
- **Search experience (gap 68/100):** A one-page single-camp site fits the SERP (mixed single-camp pages and listings). Persona scores: student 76, parent of a Grade 8 student 63, school coordinator 35 (no group or school booking path). Optional: a short note telling the camp apart from the US "Space Camp".
- **Visual / mobile (82/100):** The H1 and Register/WhatsApp buttons are above the fold at 375x812 and 1920x1080, with no horizontal overflow. About 9 inline links are under 24 px tall (WCAG 2.5.8), e.g. "Open in Google Maps" 17 px and "Switch batch" 20 px: add padding in `src/styles/main.css`. Check the contrast of the small HUD and caption text over the sky. Screenshots are in [`screenshots/`](screenshots/).
- **Backlinks (tier 0):** All existing link equity sits on `astrospacecamp.com` (Common Crawl, domain level). `sserd.org` is the strongest organiser domain, so a dedicated 2027 camp page there linking to www is the best available link. Other targets: Bengaluru school circulars, astronomy clubs, planetarium event listings, camp directories. Use Search Console Links after launch for real data.
- **Sitemap (62/100):** Valid, complete coverage. Remove `changefreq`, add real `lastmod`, and serve it from www at launch (`fixes/sitemap.xml`).

---
Specialist detail: [`findings/`](findings/) · Structured data: [`audit-data.json`](audit-data.json) · Action plan: [`ACTION-PLAN.md`](ACTION-PLAN.md)
