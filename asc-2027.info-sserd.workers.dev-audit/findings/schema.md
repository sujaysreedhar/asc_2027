# Schema / Structured Data audit (2026-12-07)

Score: 68/100

## Detected
- `/`: one JSON-LD block (5,950 chars, valid JSON, @context https://schema.org, @graph) from render.ts renderHead (L672-779): 2 Organization, 2 Event (Batch 1 2027-04-23..05-01, Batch 2 2027-06-25..07-03), 1 FAQPage, 3 VideoObject. No Microdata/RDFa.
- `/day-camp/`: NO JSON-LD (renderDayCampHead L810-831 emits none).

## Validation
- Event x2: PASS on required (name, startDate, location). Present: endDate, offset (+05:30), eventStatus, eventAttendanceMode, image, organizer (@id refs), description, offers.
- Place/PostalAddress: PASS. GeoCoordinates: 12.91/77.64 is only ~1 km precision (config calls it "approximate"); Google wants 5+ decimals.
- Offers: structurally valid (price, priceCurrency INR, availability, url, early-bird validThrough). Missing validFrom.
- Organization x2: PASS (name, url, logo ImageObject). No sameAs/contactPoint.
- VideoObject x3: PASS (name, thumbnailUrl, uploadDate, description, duration, embedUrl). Valid as-is.
- FAQPage: Info only (see below).
- @id: consistent (`https://www.astrospacecamp.com/#org-genex-space`, `#org-sserd`; every organizer/author ref resolves). Events/Videos/FAQ have no @id.

## Findings
1. HIGH, Offers contain real prices although the brief says amounts are null. camp.config.ts L138-146 has early bird 48000 and regular 50000 for both tracks; the comment (L44, L154) says keep null until signed off. Live HTML already emits them. If not signed off, remove (Offers are not required for Event rich results). Fix file 02 omits offers. Safe pattern: only emit an Offer when `amount != null` (render.ts L686/689 already does this). Make it also conditional on a new `fees.confirmed` flag, so Offers appear only after sign-off. Never emit price 0 or a placeholder.
2. HIGH, Offer `url` is the Zoho form named ".../form/Testing/formperma/..." (camp.config.ts L379, links.register). Looks like a test form; every Offer and CTA points at it. Confirm before launch. If a registration URL is missing, use the event page URL, not WhatsApp.
3. MEDIUM, all absolute URLs in the graph (og.jpg, logos, video posters, @ids) use https://www.astrospacecamp.com, which today serves the OLD 2026 site: og.jpg, /brand/genex-space.webp and the poster all return 404 there (checked). Correct for launch; images in schema will fail until cutover. Do not index staging.
4. MEDIUM, startDate T09:00 / endDate T17:00 are hard-coded in render.ts L697-698, not in config. Unverified times. Fix 02 uses date-only values (valid ISO 8601). Add real start/end times to config before re-adding times.
5. MEDIUM, `typicalAgeRange: '12-18'` (L717) is hard-coded and not in config; the verified fact is Grades 7-12. Omitted in fix. TO CONFIRM.
6. MEDIUM, /day-camp/ has no schema, and neither page has WebSite/WebPage/BreadcrumbList. Fix 03 adds WebPage + BreadcrumbList (Home > Day Camp). No Event for the Day Camp: no dates (details TBA). Home needs no breadcrumb.
7. LOW, Events lack @id and url (add `${camp.site.url}/#event-${b.id}` and url). Both events share one page URL; fine.
8. LOW, Event description embeds ephemeris text ("Mars high in the west...") computed per batch; fine but noisy. Fix uses a static description.
9. LOW, no Organization sameAs/contactPoint. Facebook (config L385) and phone +919187099707 exist but ownership by Genex vs SSERD is unconfirmed, so left out.
10. LOW, no performer: optional, not applicable. Omit.
11. Info, FAQPage (L732-734): Google retired FAQ rich results on 2026-05-07; no SERP benefit, AI/GEO benefit unconfirmed. Keep as is, no action. Only `confirmed:true` FAQs are emitted (3 of them: meals, dates final, younger-students camp). Consistency: each emitted answer matches visible page content.
12. Info, `eventStatus` EventScheduled with tentative=false for both batches: correct.

## TO CONFIRM (not emitted)
- Fee amounts 48000/50000 INR signed off? Early-bird deadlines 2027-02-28 / 2027-04-30; offer validFrom (sale start date).
- Registration URL (Zoho "Testing" form).
- Daily start/end times for each batch.
- Age range (12-18) matching Grades 7-12.
- Exact venue lat/long (5+ decimals).
- Which org owns the phone number/Facebook page (contactPoint/sameAs).

## Implementation map (render.ts)
- renderHead (L672): add @id/url to events (L693-695), drop hard-coded times/typicalAgeRange (L697-698, L717), gate offers on fees sign-off (L681-692), add WebSite node to graph (L749).
- renderDayCampHead (L810): append a `<script type="application/ld+json">` with fix 03 content (build from dayCampUrl/dayCampTitle at L805-806).
- Fix files: /fixes/01-organization-schema.jsonld, 02-event-schema.jsonld, 03-daycamp-schema.jsonld.

## Offer template (once prices are signed off; not in fix files)
Per Event: "offers": {"@type":"Offer","price":<confirmed>,"priceCurrency":"INR","availability":"https://schema.org/LimitedAvailability","url":"<final registration URL>","validFrom":"<confirmed ISO date>"}
