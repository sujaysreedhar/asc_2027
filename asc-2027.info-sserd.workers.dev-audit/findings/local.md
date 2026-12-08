# Local SEO findings (free tier only; no DataForSEO, GBP/Maps not verifiable)
Score: 44/100. Type: hybrid venue-based event (one fixed venue, national intent). Vertical: education / kids camp.
Dimensions (weighted): GBP 8/25 (unverified, no Maps embed/place link), Reviews 4/20 (none on page), On-page 15/20, NAP/citations 6/15, Schema 7/10, Links/authority 4/10.

## What works
- Venue address identical in visible text (Venue fact, FAQ), Maps search link, and Event.location PostalAddress (HSR Layout, Bengaluru, Karnataka 560102, IN).
- "Bengaluru" in title, meta description, H2s, batch cards, FAQ; Event+Place is the right model; offline attendance mode set.
- WhatsApp +91 9187099707 consistent in all wa.me links.

## Findings
1. HIGH - Old Kuppam venue live on www.astrospacecamp.com (title "2026", Kuppam, June 22-28 2026); every staging canonical/og/sitemap URL points there. Until cutover, entity signals conflict (Kuppam vs HSR). Cut over with 301-free replacement at same URL; remove Kuppam strings from old page/meta; update any GBP/directory/social listings pointing to Kuppam.
2. HIGH - Phone absent from JSON-LD and from visible text as a number (only wa.me links). Add telephone/contactPoint (+919187099707) to Organization; show the number visibly (render.ts, camp.config.ts).
3. HIGH - No GBP/Maps evidence: no Maps embed (schematic SVG only), no place URL, no reviews. Web search tooling returned nothing (Google blocked fetch, DDG empty); existence of a GBP for Genex Space / Astro Space Camp is UNVERIFIED. Check manually at business.google.com (search only, do not create). Genex Space (genex.space, ISRO partner) is the likely GBP owner, category e.g. "Science museum"/"Educational organization"/"Summer camp" (TO CONFIRM). Link the Maps share URL once found; add as sameAs.
4. HIGH - Offer.url / register link is a Zoho form named "Testing" (forms.zohopublic.in/.../Testing/...). Rename/replace with production form (config registerUrl/links.register).
5. MEDIUM - Organization nodes (Genex Space, SSERD) have no address, telephone, sameAs, contactPoint. Add PostalAddress to Genex Space org (same as venue), sameAs (genex.space socials, YouTube channel, GBP URL, Wikipedia/LinkedIn if any). Use Organization (or EducationalOrganization for SSERD only if it runs educational programs - TO CONFIRM); do not add a LocalBusiness type for the camp itself.
6. MEDIUM - geo is 12.91 / 77.64 (2 decimals, ~1 km). Replace with 5-decimal venue coordinates from Maps (TO CONFIRM; do not guess).
7. MEDIUM - Event.offers: name says "Advanced or Basic track" with price 48000/50000 although the brief says fees intentionally unsigned; confirm the amounts are approved before they ship in schema. Events lack organizer url/performer is fine; add per-batch url and eventStatus fine.
8. MEDIUM - "Bangalore" appears nowhere on-page (only "Bengaluru"). Most Indian kids-camp queries use "Bangalore". Add natural mentions (e.g. FAQ "Where is the camp in Bangalore?", "Bengaluru (Bangalore)" in meta description/H2 of the venue section); keep "Bengaluru" in title. "Residential space camp Bangalore" is not measured (no volume data).
9. MEDIUM - Reviews/testimonials: none on page and no aggregateRating (correct: do not fabricate). Section only invites stories via WhatsApp; "2,000+ students" claim is unsourced. Add real, attributed parent/student quotes; collect Google reviews after GBP confirmed; only mark up Review if genuine and not self-hosted about own entity-compliance caveats.
10. LOW - /day-camp/ has no venue/address details ("to be announced"); keep Event schema off it until details exist.
11. INFO - Citations (not checked live): relevant Indian listings are Google Business Profile, Justdial, Sulekha, ExploreMyCity/Kidsstopress/ParentCircle/Little Black Book camp listings, Bangalore Mirror/Times event listings, BookMyShow/Insider (events), ISRO/Antariksh and NCERT-type science directories, YouTube channel linking. Yelp/BBB are not relevant in India. Keep NAP identical to the site address string.

## Limitations
No DataForSEO, no Google/Maps/GBP access, no live directory checks; competitor and proximity data unavailable.
