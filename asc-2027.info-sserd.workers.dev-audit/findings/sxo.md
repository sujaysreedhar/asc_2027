# SXO findings (Astro Space Camp 2027, staging asc-2027.info-sserd.workers.dev)

SXO Gap Score: 68/100 (separate from SEO Health Score). Method: 7 WebSearch queries, snippet-level only (no live SERP/PAA boxes, no volumes, no rankings measured).

## Primary finding: page-type mismatch is LOW (ALIGNED / minor)
SERP for "space camp India / Bangalore / residential astronomy camp" is mixed: single-camp landing pages (SPACE India, astrospacecamp.pages.dev, Agastya, IIST@Schools), third-party listings (school.noticebard, scholasticworld blogspot, meraevents, urbanaut, insider.in), news/PDF/slideshare, and US Space Camp (Alabama) for generic "space camp". No dominant listicle/directory. Consensus: single-camp landing page ~45% (low-moderate confidence, snippet-based). A one-page single-camp site fits; mismatch severity = ALIGNED for type, but HIGH for "decision information completeness" (see below).

## Biggest SERP risk: the brand SERP is held by another domain
Queries "space camp Bangalore", "residential camp grades 7-12", "Astro Space Camp 2027" return **astrospacecamp.pages.dev** (/bangalore, /residential) plus 2022 slideshare, 2024 noticebard, 2025 scholasticworld listings. Those carry 2024-2026 dates, Kuppam/Agastya venue or a day format at INR 3,499/4,499. The 2027 Genex Space facts are not indexed anywhere. www.astrospacecamp.com still serves the 2026 site. Also stale snippets show "8-16 May 2026, 7-day 6-night" for Genex/SSERD (conflicts with 2027 9 days/8 nights). Parents will meet 3-4 conflicting versions. Fix: launch 2027 on the canonical host, 301/consolidate pages.dev, update SSERD, Facebook, noticebard/scholastic listings; entity page on sserd.org and genex.space linking to the canonical.

## SERP Features & Question Signals
| Feature | Observed (via WebSearch only) |
|---|---|
| AI Overview | Not observable via WebSearch. Unmeasured. |
| Featured snippet | Not observable. Candidate: "what is the fee / dates" for SPACE India pages. |
| PAA | Hidden. Question-mining fallback (live Google PAA box hidden in WebSearch), inferred from result themes: How much does a space camp in India cost? Is it safe for kids / residential? What age/grade? Is there a camp in Bangalore? Does it give a certificate? How to join NASA Space Camp from India? Is pickup/drop available? |
| Video/Image packs | Not observable. Site has 3 VideoObject films + 60 alt-texted photos: good asset base. |
| Local pack | Not seen for camp queries (event/programme intent, not a place). Day-camp/"near me" queries may trigger it; no GBP. |
| Discussions/forums | Only a 2009 bas.org.in thread; no recent reviews. Trust gap competitors also have. |
| Related searches | Not visible. Intents seen: NASA/US Space Camp sponsorship, Planetarium summer workshops, stargazing weekends (urbanaut), school-based camps (Spacenaut INR 1,250-1,650). |

## Mix of rival offers (what Google rewards)
Short/cheap day or weekend camps (INR 1,250-9,000) dominate "kids Bangalore"; long residential INR 48-50k is a premium niche. Rival pages that win show: ages/grades, dates, venue, fee, "pickup/drop on request". Independent safety reviews are absent across the SERP, so a visible safety/supervision section is a differentiator.

## User stories (each tied to a signal)
1. Parent of Grade 8 (consideration): "As a parent, I want to know where my 13-year-old sleeps, who supervises, and what it costs, so I can decide to send him for 9 nights." Signal: results contain venue+fee+pickup lines; no independent safety reviews; PAA-style safety questions.
2. Parent (awareness): "I want to know if this camp is current and legit (ISRO tie, years running)." Signal: conflicting 2022-2026 listings, SPACE India "ISRO-registered" claim.
3. Teacher/coordinator (decision): "I want group/school booking terms and a contact." Signal: Spacenaut/SPACE India school-based and batch-size results. Site has no group path.
4. Student (awareness/consideration): "I want to see what I'll build and if I fit Basic vs Advanced." Signal: IIST, Agastya listings lead with activities.

## Parent information findability (homepage)
| Need | Status |
|---|---|
| Dates | Found: batch cards, Batch 1 23 Apr-1 May 2027, Batch 2 25 Jun-3 Jul 2027 |
| Fees | Found: INR 48,000 early bird / 50,000 regular both tracks (confirm GST, transport, extras) |
| Early-bird deadlines | Found per batch (28 Feb, 30 Apr 2027) |
| Venue address | Found (Genex Space, HSR Layout) |
| Food | Found, confirmed (vegetarian) |
| Accommodation | NOT found: "To be confirmed" (12 TBC tags on page) |
| Safety/supervision, ratio | NOT found: FAQ says details later; "24/7 security" only in inclusions |
| Medical, phone policy | NOT found: deferred |
| Refund/cancellation | NOT found: "ask on WhatsApp before you pay" (blocks decision) |
| Pickup/drop | NOT found: TBC |
| Packing list | Deferred |
| Testimonials/reviews | None (testimonials array empty); only counts (2000+ students, 50+ camps) |
| Group/school booking | None |
| Email contact | None (WhatsApp/phone only) |
| Register link | Points to a Zoho form named "Testing" (permalink contains /form/Testing/): verify it is the production form |

## Gap scoring (SXO Gap Score 68/100)
Page type 13/15 (single-camp landing matches; /day-camp/ is a stub). Content depth 11/15 (rich on programme, thin on logistics/safety; 2,050 words). UX 10/15 (clear CTA, anchors; TBC overload hurts). Schema 13/15 (Event, Offer, FAQPage, VideoObject present per context; FAQPage no longer earns rich results for most sites; keep for entity use). Media 14/15 (real photos, 3 films, alt text). Authority 7/15 (no reviews/testimonials, no named staff/faculty, no ISRO/partner proof links beyond logos). Freshness 6/10 (2027 content good, but old listings elsewhere contradict it; day camp "TBA").

## Personas (Relevance/Clarity/Trust/Action, 25 each)
| Persona | Rel | Clr | Trs | Act | Total |
|---|---|---|---|---|---|
| Teacher/coordinator booking group | 8 | 12 | 10 | 5 | 35 (weakest) |
| Parent, Grade 8, comparing camps | 21 | 18 | 10 | 14 | 63 |
| Student | 23 | 20 | 15 | 18 | 76 |
Weakest-first fixes: (1) group-booking block + email + invoice/GST note; (2) parents: replace each TBC with fact or dated "will be confirmed by <date>", publish a safety & supervision section (ratio, warden, medical, phone policy), refund policy text, 2-3 named parent/alumni testimonials, sample day schedule PDF; (3) students: add a Basic vs Advanced chooser "which track am I?".

## Recommendations (source files)
- High: resolve brand SERP duplication and old listings (off-site + launch cutover, www.astrospacecamp.com). 
- High: src/content/camp.config.ts faq/venue: fill accommodation, pickup, supervision, medical, refund; mark confirmed:true only when signed off. Move key facts above the FAQ (hero facts strip: dates, grade, fee, venue).
- High: links.register: swap Zoho "Testing" form for the production form.
- Medium: add testimonials[] (empty), email in contact.email, group-booking CTA.
- Medium: src/content/render.ts day-camp page: with 101 words it cannot rank for "day camp Bangalore grades 3-6"; add age, timing, dates window, price range or waitlist form; consider noindex until content exists.
- Low: add brief "NASA Space Camp vs Astro Space Camp India" disambiguation copy to capture US Space Camp queries.
Cross-skill: /seo content (E-E-A-T, testimonials/safety), /seo schema (check Event offers/availability), /seo local (HSR Layout GBP for Genex Space).

## Limitations
No live SERP, PAA, AI Overview, volumes, CTR, CWV or analytics. WebSearch is US-only so India-localised results may differ. Staging host is not indexable-equivalent to the canonical. Day-camp page only skimmed via config. Rendering used cached raw/homepage.html (raw mode, no browser sandbox issue). Competitor facts from snippets, unverified.
Generate a PDF report? Use /seo google report
