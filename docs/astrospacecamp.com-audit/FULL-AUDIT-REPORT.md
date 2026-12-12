# Astro Space Camp SEO audit

**7 December 2026 · Live site and 2027 release candidate**

**Correct the live registration link first.** The 2027 waitlist on the public homepage opens a form headed **Astro Space Camp - 2026**. Search and social metadata also advertise the June 2026 camp in Kuppam. The workspace build already contains a 2027 form, Bengaluru venue, batch dates and fees. Both dates match the choices in the public 2027 form. The immediate work is to replace the old visitor journey and verify the production host serves the new pages correctly. [Live homepage](https://www.astrospacecamp.com/) · [Live registration destination](https://forms.zohopublic.in/virtualoffice1infoss11/form/AstroSpaceCamp2026/formperma/PygtWswBVd3Yy87GUcdtq9jjWaOikG4nkopJMttItvc) · [2027 registration destination](https://forms.zohopublic.in/virtualoffice1infoss11/form/Testing/formperma/b58UoayajZrls2DiCHdD6GwbDaOYbttgTuzsclc6c6k)

## What a visitor or crawler receives

| Check | Public website on 7 December | Fresh local production build |
|---|---|---|
| Homepage | HTTP 200. Title says 2026, H1 renders as “2027”, schedule and venue describe June 2026 in Kuppam. The initial HTML has an empty application root. | Static HTML contains the camp details and registration links with JavaScript disabled. The title identifies 2027, Grades 7–12 and Bengaluru. |
| Day Camp | HTTP 200 with the homepage title. Chromium renders a “404 SIGNAL LOST” page. | A distinct, self-canonical page for Grades 3–6. Its WhatsApp link offers notification when details are ready. |
| Invented URL | HTTP 200 with the same error screen as Day Camp. This is a soft 404. | The build includes a custom 404 document with a `noindex` directive. The production server controls the response status. |
| Crawl discovery | `/robots.txt` allows crawling and omits the sitemap. `/sitemap.xml` returns HTTP 404. | The robots file points to a valid XML sitemap containing the canonical homepage and Day Camp URLs. |
| Host and sharing | Both the HTTP www URL and HTTPS apex URL redirect to HTTPS www in one 301 hop. The homepage canonical points back to the redirecting apex. The share image points to a generic Lovable asset. | Canonicals use HTTPS www and the share image is a local camp asset. |
| Phone and desktop | Chromium rendered the homepage at 390 and 1440 CSS pixels without horizontal overflow. | Both widths fit. The static homepage contains 76 image elements. All have alt attributes and explicit dimensions. All 159 distinct root-relative asset references tested in homepage markup exist in the build. |

Public endpoints used for these checks include the [homepage](https://www.astrospacecamp.com/), [Day Camp route](https://www.astrospacecamp.com/day-camp/), [robots file](https://www.astrospacecamp.com/robots.txt) and [sitemap](https://www.astrospacecamp.com/sitemap.xml). The build snapshot came from the current working tree, including its uncommitted changes. The links below point to the source files that generate it. [Site configuration](../../src/content/camp.config.ts) · [Page generation](../../src/content/render.ts) · [Build inputs](../../vite.config.ts)

## Priorities

### 1. High · Send 2027 enquiries to the 2027 form

The live “Join the Waitlist” button calls a handler that opens the old Zoho form. Its public heading confirms the 2026 season. The new form opens with **Astro Space Camp 2027** and offers **23 April–1 May** and **25 June–3 July**, matching the local cards. The new form URL contains the word “Testing”, but its actual content identifies the correct season. Check the destination from each live registration button after switching it. If registration is open, label the action “Register for 2027” so families know what they are doing. No registration or payment was submitted during this audit. [Production homepage](https://www.astrospacecamp.com/) · [2027 form](https://forms.zohopublic.in/virtualoffice1infoss11/form/Testing/formperma/b58UoayajZrls2DiCHdD6GwbDaOYbttgTuzsclc6c6k)

### 2. High · Publish the correct edition and preserve links at launch

Deploy the generated HTML for both routes, the sitemap, robots file and camp share image together when the release is approved. Ensure the host serves `/day-camp/` as its own document and returns HTTP 404 on an unknown path. Configure permanent redirects for historical paths with a relevant successor. Both `/residential` and `/jss` currently return the old HTML shell with HTTP 200 and no redirect.

The production navigation also exposes `#schedule`, `#activities`, `#location`, `#register` and `#about`. Those five IDs are absent from the 2027 build. Preserve relevant fragments in the new page, for example by adding `schedule` at the itinerary and `register` at the batch cards. URL fragments stay in the browser, so a host redirect rule alone cannot translate old homepage fragments. The current `#gallery` target already exists in the new build. [Migration inventory](../old-site-migration-plan.md) · [Google’s URL migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

### 3. High if Google event visibility matters · Give each batch a page

The new homepage emits two Event records, two Organization records, a FAQPage and three VideoObject records. Each Event includes the venue and INR 48,000 early-bird and INR 50,000 regular offers. Google requires a distinct page focused on each event for its event search experience. Add stable, self-canonical batch URLs, link them from the cards and sitemap, and place each Event on its corresponding page.

The generator also inserts 09:00 start and 17:00 end for both batches. Verify those hours or output dates alone. All four offers use `LimitedAvailability`, which Google omits from its supported event-offer availability values. Use a supported value that accurately describes booking status, or omit it until confirmed. Test the deployed batch URLs with Google’s Rich Results Test. [Event generator](../../src/content/render.ts) · [Google Event requirements](https://developers.google.com/search/docs/appearance/structured-data/event)

### 4. Medium · Answer the questions families ask before paying

The release candidate identifies the teaching venue in HSR Layout and shows deadlines for both early-bird offers. Accommodation, pickup and the supervision ratio are pending. The refund answer sends parents to WhatsApp. Publish the approved arrangements and refund terms near the fee table, with a contact for unanswered questions. Link the organiser’s approved privacy information where families leave for the form. Keep the teaching venue and overnight accommodation separately labelled.

The public Genex Academy page lists an address in Koramangala. Identify the camp’s HSR Layout venue on the organisers’ 2027 announcements and link those announcements to the camp. An organiser office and a seasonal camp can legitimately use different addresses. A comparable Bengaluru residential programme gives families separate fees, safety and venue information before they apply. [Camp configuration](../../src/content/camp.config.ts) · [Genex Academy page](https://genex.space/genex-space-academy/) · [GenWise programme](https://summer.genwise.in/summer-program)

### 5. Medium · Make the search result and main heading identify the programme

The release candidate’s H1 reads “This is the sky your child will see on night one.” It works as creative copy. Place the programme name, location and year in the main heading and retain the sky line as supporting copy. The current meta description runs to 280 characters and opens with a comparative claim. Lead with details a family can verify. Keep “India’s longest-running” only if the organisers can substantiate the comparison. The published SSERD record supports a history dating back to 2017. [Candidate titles and descriptions](fixes/metadata.csv) · [SSERD’s 2017 camp record](https://www.youtube.com/watch?v=5deTMTAd_Tc)

The Day Camp page is a short notification page. Keep that status explicit. When confirmed, add dates, hours, venue, fees, collection arrangements and activities before promoting it for booking searches. The residential batches already have enough distinct facts to support pages for April and June. [Day Camp configuration](../../src/content/camp.config.ts)

## Mobile performance and crawl evidence

The installed SEO crawler discovered one public HTML page from the homepage, with zero crawl errors. The skill’s mobile renderer measured zero visible words before JavaScript and 1,067 afterwards. The H1 and registration controls appeared after rendering. The 2027 homepage already delivers one H1, nine H2s and registration links in the original HTML. Keep that property through deployment. [Google’s JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

Three repeat phone-width tests on production recorded largest contentful paint at 2.36, 0.60 and 0.92 seconds. These runs used fresh Chromium contexts, a 390 × 844 viewport and the workstation’s network and CPU. On loopback the 2027 page painted its H1 early, but its first-visit countdown deliberately waits 1.2–4 seconds before the exit animation. The phone also requested an 840 kB sky-rendering script, roughly 230 kB gzipped in the build. Test how soon a parent can read the dates and select Register on a midrange Android phone over mobile data. If the intro delays that action, let the registration controls appear before it ends. [Countdown implementation](../../src/motion/preloader.ts) · [Live mobile screenshot](screenshots/production-mobile.jpg) · [2027 mobile screenshot](screenshots/preview-mobile.jpg) · [Live desktop screenshot](screenshots/production-desktop.jpg) · [2027 desktop screenshot](screenshots/preview-desktop.jpg)

## Discovery and evidence limits

A branded 2027 search surfaced the camp’s own 2026-titled result and a historical Genex post. These are concrete examples of the material available to search engines and AI assistants. Query opportunities grounded in the actual offer include “Astro Space Camp 2027 dates and fees”, “residential space camp Bengaluru Grades 7–12”, the individual batch months and “space day camp Grades 3–6”. Focus the first three on the residential overview and batch pages. Reserve the last for Day Camp. SpaceSkool’s dedicated camp page is a relevant example of a programme landing page. [Camp search result destination](https://www.astrospacecamp.com/) · [Historical Genex announcement](https://www.linkedin.com/posts/genexspace_astro-space-camp-2026-registrations-activity-7408813107936075776-8AQO) · [SpaceSkool camps](https://www.spaceskool.com/programs/offline/camps)

Google’s public mobile PageSpeed request returned HTTP 429. The performance measurements in the evidence file are local browser observations. Search Console index coverage, clicks, conversions, backlink totals, live assistant citations and field Core Web Vitals were unavailable. The audit assigns priorities using observed behaviour and leaves the aggregate health score unscored. [Action plan](ACTION-PLAN.md) · [Structured evidence](audit-data.json)
