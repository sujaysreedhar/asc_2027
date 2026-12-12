# GEO / AI Search Readiness (staging https://asc-2027.info-sserd.workers.dev/), 2026-12-07
Heuristic checklist score: **74/100** (not a predicted citation rate). Pre-launch: the real risk is the production domain, not staging.

| Dimension | Weight | Score |
|---|---|---|
| Citability | 25 | 78 |
| Structural readability | 20 | 82 |
| Multi-modal | 15 | 80 |
| Authority & brand | 20 | 55 |
| Technical accessibility | 20 | 80 |

## AI crawler access
robots.txt: `User-agent: * / Allow: /` + Sitemap line (points to www.astrospacecamp.com, not staging). No per-bot blocks.
- OAI-SearchBot, Claude-SearchBot, PerplexityBot (search/retrieval): allowed. UA-spoofed curl for OAI-SearchBot, ClaudeBot, PerplexityBot all got HTTP 200 from Cloudflare: no UA-level bot blocking detected. (Spoofed UAs do not test Cloudflare "AI Crawl Control"/Bot Fight Mode for verified bots; re-check on the production zone.)
- GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, cohere-ai (training/grounding): allowed by default; optional policy decision.
- Googlebot/Applebot govern AI Overviews / Siri: allowed.
- Content is static HTML (is_spa=false), ~2,050 words extracted: AI crawlers without JS can read it. Big contrast: the live 2026 site at www.astrospacecamp.com is a CSR shell (`<div id="root">` only), so retrieval bots see nothing there.

## llms.txt
Not present. /llms.txt returns HTTP 200 with the homepage HTML (soft-404 fallback), which is worse than a clean 404: a parser may treat it as malformed llms.txt. Optional, no Google ranking weight. Fix: real 404 for unknown paths (host config) or ship a short factual public/llms.txt.
RSL 1.0: none (optional).

## Citability (homepage extracted_text)
Strong: extractable, self-contained blocks: what-they-learn (4 subjects), method (learn-build-launch), FAQ (11 Q&A in FAQPage JSON-LD, answers 20-60 words), explicit "Both batches ... nine days and eight nights each", Grades 7-12, vegetarian meals, WhatsApp +91 91870 99707, 11th year / since 2017 / 2,000+ students.
Gaps (assistants will answer "unknown"):
- Fees: none ("Fees announcing soon"). Accommodation, supervision ratio, medical, phone policy, refunds: all "to be confirmed". Safety Q answers only "taught safety rules first".
- Dates are in batch cards (JS-free HTML) but NOT in any prose sentence; extracted text for the Dates FAQ says "find the dates on every batch card". Add one literal sentence: "Batch 1: 23 April to 1 May 2027; Batch 2: 25 June to 3 July 2027" (verified in camp.config.ts).
- "Where" Q says Genex Space, HSR Layout but residential stay location unknown; the FAQ should state clearly that classes are in HSR Layout Bengaluru, not Kuppam.
- Day Camp page 101 words, "to be announced": thin.
- Hero text includes decorative sky data sentences ("Mars high in the west...") that dilute extraction; minor.

## Entity clarity and authority
- Names: "Astro Space Camp", "Genex Space", "SSERD" (expanded to Society for Space Education Research and Development in config), roles "ISRO educational content partner" / "ISRO Space Tutor" are self-claimed; no linked ISRO evidence. Lead with the claim only if verifiable (TO CONFIRM).
- JSON-LD: Event, Place, Offer, Organization, FAQPage, VideoObject present (5.9 KB). **No sameAs** emitted (render.ts has none); only one social (Facebook astrospacecamp.sserd) configured. No author/dates on page; no Wikipedia/Wikidata entity. Genex Space has a YourStory company page; SSERD has sserd.org.
- Name collision: "Astro Space Camp" also = ISSET London (ages 7-12, King's College) and NASA "Astro Camp" results; disambiguate with "Bengaluru, India, Genex Space x SSERD" in titles and first sentence.

## Search & Entity Grounding Check (WebSearch Proxy)
NOT a Live Assistant Visibility Snapshot (no paid-tool data). Point-in-time, results vary by model/session/location. recheck_date: **2027-01-06** (30 days).

| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | space camp in Bangalore for students | category | Partly (as "Astro Space Camp (Agastya)") | No | slideshare.net (2022 deck), astrospacecamp.pages.dev/bangalore, /residential, scholasticworld.blogspot.com (2024), school.noticebard.com | Answer attributes camp to Agastya Kuppam; "no 2026 schedule found" |
| 2 | residential space camp India 2027 | category/commercial | Partly | No | iist.ac.in, isro.gov.in YUVIKA, inshorts, astrospacecamp.pages.dev, scholasticworld.blogspot.com (2025) | Says no 2027 camps announced; lists ASC with 2025 Agastya dates |
| 3 | Astro Space Camp Genex Space | brand | Yes (as astrospacecamp.pages.dev) | No | astrospacecamp.pages.dev, yourstory.com/companies/genex-space, sserd.org, isset.space | Dates "late April to early May 2025", location Agastya campus; ISSET London conflated risk |
| 4 | summer camp astronomy rocketry Bengaluru grades 7-12 | use-case | Yes (Scholastic World listing) | No | scholasticworld.blogspot.com/2025/03, slideshare, noticebard, Vaayusastra forms | Reported 8-16 May 2026 dates, now past; no 2027 |
| 5 | SSERD Astro Space Camp | brand | Yes | No | sserd.org, astrospacecamp.pages.dev | Dates 2025; ISSET and NASA Astro Camp noise |
Not run: "Astro Space Camp 2027 fees" (no fees exist yet).
Findings: assistants today ground on astrospacecamp.pages.dev (older mirror/site), blogspot/noticebard listings, sserd.org and old decks; neither astrospacecamp.com nor staging was cited. All carry stale Agastya/Kuppam and 2025/2026 dates.

## Off-Site Entity Consistency Matrix
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| 2027 site (staging) | asc-2027.info-sserd.workers.dev | n/a (canonical -> www.astrospacecamp.com) | Astro Space Camp | Genex Space HSR Layout Bengaluru; 23 Apr-1 May & 25 Jun-3 Jul 2027; Gr 7-12 | indexable duplicate until launch |
| Live 2026 site | www.astrospacecamp.com | yes | Astro Space Camp 2026 | CONTRADICTS: Agastya Kuppam, 22-28 Jun 2026 (7 days), early-bird; og:image lovable.dev; canonical non-www | CSR shell, no sitemap (404); canonical to be replaced at launch |
| Pages.dev site | astrospacecamp.pages.dev (+/bangalore, /residential) | unknown | AstroSpaceCamp 2025 | CONTRADICTS: 2025 dates, Agastya; "Best International Space and STEM camp" | Most-cited by assistants; stale, needs redirect or update |
| SSERD | sserd.org | unknown | SSERD | Lists Astro Space Camp + Summer ASC, JSS Cohort 4, registrations open | verify what it says about 2027 |
| Genex Space | genex.space; yourstory.com/companies/genex-space | unknown | Genex Space | "ISRO educational content partner", Bangalore edtech | YourStory description needs 2027 update |
| Third-party listings | scholasticworld.blogspot.com (2024, 2025 posts), school.noticebard.com, slideshare 2022 | no | Astro Space Camp | Past dates; Scholastic: Genex x SSERD, Bengaluru, 8-16 May 2026 | outreach to update |
| Facebook | facebook.com/astrospacecamp.sserd | unverified | Astro Space Camp | not checked | only social in config |
| Others (YouTube, X @AstroSpaceCamp declared on 2026 twitter:site, LinkedIn, GBP, Wikidata) | n/a | unverified | n/a | none verified | 2027 site has no sameAs |

fact_contradictions:
1. Venue: Kuppam/Agastya (2026 site, pages.dev, most third parties) vs Genex Space HSR Layout Bengaluru (2027). Scholastic 2026 listing already says Bengaluru: so 2026 itself has conflicting venue statements (clarify which is true; TO CONFIRM).
2. Dates: 22-28 Jun 2026 (7 days) vs 8-16 May 2026 (Scholastic) vs 2025 dates (pages.dev) vs 2027 (9 days/8 nights).
3. Organiser: Agastya International Foundation (old) vs Genex Space x SSERD (2027). Agastya is not in the 2027 partner list.
4. Edition: "11th year / since 2017" (2027) vs "2026" labels on the live site.
5. Grades: 6-12 in several listings vs 7-12.
6. Same-name ISSET London "Astro Space Camp".
7. Canonical/host: www canonical in 2027 head vs non-www canonical on the old site; sitemap 404 on www.

## Brand mention analysis
No YouTube/Reddit/Wikipedia presence verified in searches. 2027 config has 3 YouTube videos (VideoObject), but no channel linked as sameAs. No Reddit/Wikipedia mention observed. Unmeasured; not scored.

## Platform readiness (qualitative; no paid-tool numbers)
- Google AIO: good content/schema, but not indexable under the intended canonical until production launch; Event schema must match visible dates.
- ChatGPT Search / Perplexity / Claude: crawlable static HTML is a strength; they currently ground on stale pages.dev/blog listings, so the production switch and off-site cleanup decide visibility.
- Bing Copilot: same; submit sitemap in Bing Webmaster after launch.

## Top 5 changes
1. (High, Off-Site/Hosting, 1-2 h) At launch, replace www.astrospacecamp.com with the 2027 build; 301 astrospacecamp.pages.dev/* to it; sitemap live. Keep a short "2026 edition archive" page so history is not contradictory.
2. (High, Codebase, 1 h) Put literal dates, venue ("Genex Space, HSR Layout, Bengaluru; not Kuppam"), grades and duration in one prose answer block + the Dates/Where FAQ answers; add sameAs (Facebook, YouTube channel, sserd.org, genex.space) to Organization in src/content/render.ts.
3. (High, Off-Site, 2-3 h) Update sserd.org, genex.space, YourStory, Facebook, Scholastic World/noticebard listings with 2027 facts (see fixes/05-copy-and-offsite.md).
4. (Medium, Codebase/Host, 1 h) Fill fees and safety/supervision/medical/refund answers when decided (publish only confirmed); stop soft-404 so /llms.txt and unknown paths return 404.
5. (Low, Codebase, 30 min) Optional public/llms.txt with verified facts; decide training-bot policy.

Rendering note: no browser render used (raw mode); no sandbox warning.
