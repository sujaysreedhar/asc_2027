# Content Quality / E-E-A-T (2026-12-07) - score 68/100

Scripts: content_quality.py (homepage extracted text, 755 tokens): overall 83, filler 0, AI-pattern 0, density 0.477, repetition 12 (advisory only). metadata_template.py: site_risk low, templated_ratio 0, no shared CTA.

E-E-A-T (internal model): Experience 70, Expertise 62, Authoritativeness 58, Trust 55 -> ~61 weighted.

## Findings
- HIGH Trust: parent safety answers are all "to be confirmed" (supervision, accommodation, ratio, phones, medical, refunds, pickup). 8 of 11 FAQ items unconfirmed. Residential camp for minors: this is the main conversion and trust gap. Fix: publish verified supervision ratio, named lead/safety officer, medical support, accommodation (camp.config.ts faq/venue).
- HIGH Experience/Trust: no testimonials (testimonials: [] -> "Share your story"). Photos (about 60 alt-texted real camp photos, 3 videos) are a strength, but no parent/camper quotes or named instructors.
- HIGH Authoritativeness: no named people (director, instructors, speakers), no email, no About/credentials page. "ISRO educational content partner" / "ISRO Space Tutor" are unsubstantiated claims; add proof links. "India's longest-running residential space camp" is an unverified superlative (config only supports since 2017, 11th edition); needs evidence or soften.
- HIGH /day-camp/ thin (101 words): placeholder with no dates, venue, fees, programme, ages rationale. Acceptable as coming-soon but consider noindex until populated or add what is known (format, goals, safety, notify option). Not in sitemap value until then.
- MEDIUM Metadata: homepage title 89 chars (truncates around 60), description 280 (truncates around 155). og:description duplicates meta. Rewritten in fixes/04. Day camp title 70 chars.
- MEDIUM Heading structure: homepage h1 is poetic ("This is the sky your child will see on night one") with no keyword; first h2 holds the positioning claim. h3s Aircraft/Rockets/Satellites/Astronomy fine. Day camp has single h1 only, no h2. Consider a visually fine h1 that names the camp, or a keyworded subline.
- MEDIUM Depth vs parent intent: strong on curriculum and day-by-day itinerary; weak on logistics (what students wear, daily schedule, staff, age grouping, why two tracks, how to pick Advanced vs Basic, outcomes).
- LOW Readability: short sentences, plain English, no filler or AI phrasing; "Mission log"/"Ground station"/"Ascent" labels are clever but hurt scannability and AI extractability.
- LOW Stale claim risk: "Seats are limited"/"Limited seats" badges with no seat counts; "Both batches are confirmed" vs earlier tentative status is fine (tentative=false).

## Cross-page fact consistency
- No contradictions between / and /day-camp/ (Grades 7-12 vs 3-6, phone +91 91870 99707 both).
- Fees: AUDIT-CONTEXT says amounts are null, but camp.config.ts and live HTML publish 48,000 early bird / 50,000 regular for both tracks (Offer JSON-LD price 48000/50000, early bird to 2027-02-28 and 2027-04-30). The page text FAQ/hero still say nothing contradictory, but confirm numbers are signed off (config comment says keep null until organisers sign off). Also pendingMessage "Fees announcing soon" is unused.
- Old site (www.astrospacecamp.com, 2026) shows Kuppam/Agastya and June 22-28 2026; will contradict until 2027 site replaces it (not a content defect on staging).
- FAQ "Are the dates final? Yes" is confirmed while venue accommodation/pickup are not: fine but flag to keep dates consistent: Batch 1 23 Apr-1 May 2027, Batch 2 25 Jun-3 Jul 2027 (9 days each: consistent).
- Video "Every rocket tells a story" caption says previous camp; stats "11 years, since 2017" -> 2017..2027 is 11 editions; "11th year" vs "11 years running" consistent.

## AI citation readiness: 58/100
Good: self-contained definition-style lines ("Nine days, two tracks..."), FAQPage, Event/Offer/VideoObject JSON-LD. Weak: no explicit "Who/What/When/Where/Cost" summary block near the top, answers in FAQ are mostly deferrals, no author/organisation authority statement with proof. Add a 50-80 word fact box: dates, venue, grades, fee, inclusions, contact.

## Fix mapping
Metadata: src/content/camp.config.ts site.title/description (homepage), head code in src/content/render.ts (day-camp). Trust content: camp.config.ts faq, testimonials, organizers; new About/Safety section in render.ts.
