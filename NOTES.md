# NOTES: assumptions, unverified facts, open items

Read this before launch. Items are ordered by how much they matter to a parent reading the site.

## 1. Must resolve before launch

| # | Item | Status | Where to fix |
|---|------|--------|--------------|
| 0 | **Venue moved to Genex Space, Bengaluru** (7 Dec 2026) | The client's batch details say *Location: Genex Space, Accommodation: TBC*, and they confirmed the camp moves from the Agastya campus, Kuppam, to Genex Space in Bengaluru. Every Kuppam/Agastya mention is gone from the site, and the hero sky, posters and share image are now computed for Bengaluru. **Check before launch:** (a) the street address (7C, 1st C Main, 14th A Cross Road, Sector 6, HSR Layout, 560102) comes from genex.space, so confirm the camp is held there and not at another Genex site; (b) the coordinates 12.91° N, 77.64° E are an estimate for HSR Layout Sector 6; (c) **accommodation and pickup/drop** show "To be confirmed" until set; (d) the "Is the camp safe?" FAQ no longer mentions Agastya's 24/7 campus security and is marked "To be confirmed"; the inclusions list still says "24/7 security" (from the brief), so confirm it holds at the new venue. | `venue` in the config |
| 0b | ~~**The hero promised a dark sky the city will not show**~~ | **Resolved 8 Dec 2026** by the client's feedback that the site leaned too much on astronomy. They want space tech and Bengaluru's space industry to lead, without naming organisations. The headline is now "Train like an astronaut. Build like an engineer." (`heroTitle`, also on og.jpg). The star sky stays as a backdrop, but no copy promises it any more. Also removed: the "Star positions computed" credit, the per-night moonrise lines in the itinerary, and the sky summary in the Event data. Astronomy is now the "Space science" subject, listed last in the highlights. The tone follows the 2026 site ("Ready for liftoff?"). | `heroTitle`, `heroSubline`, `disciplines` in the config |
| 1 | ~~**Fees**~~ | **Set 7 Dec 2026.** Early bird ₹48,000, regular ₹50,000, the same for both tracks, so each batch card shows one table ("Advanced or Basic track"). The early-bird deadline is per batch: 28 Feb 2027 (Batch 1) and 30 Apr 2027 (Batch 2), in `batches[].earlyBirdUntil`. The site is static, so after a deadline a visitor's browser strikes the early-bird price through and says "ended" (`earlyBird()` in `src/ui/basics.ts`); rebuild to remove it from the HTML and the schema.org offers (which carry `validThrough`). Both batches show a **Limited seats** badge and use `LimitedAvailability`. **Refund policy** is still unknown; its FAQ routes to WhatsApp. | `tracks[]`, `batches[]` |
| 2 | ~~**Dates**~~ | **Confirmed 6 Nov 2026** by the client, from their batch sheet: Batch 1 **23 Apr – 1 May 2027**, Batch 2 **25 Jun – 3 Jul 2027** (both Fri → Sat, 9 days / 8 nights). `tentative` is now `false` on both, so no badge is rendered, the batches lede and the "Are the dates final?" FAQ both read as confirmed, and the JSON-LD carries plain dates. | `batches[].start/end`, `batches[].tentative` |
| 3 | ~~**WhatsApp +91 81476 19141**~~ | **Replaced 7 Dec 2026** by the client's contact number **+91 91870 99707**, which the old astrospacecamp.com already used for WhatsApp. It is used for every WhatsApp link and as a tap-to-call number on the batch cards and the FAQ. | `contact` |
| 4 | ~~**Organiser logos**~~ (Genex Space, SSERD) | **Switched on 7 Dec 2026.** Both were copied from the old astrospacecamp.com into `public/brand/`. An earlier note here said the Genex logo was dark blue and would not show on the dark footer: that was wrong. Rendered, it is a white wordmark under a mid-blue globe, and SSERD is mid-blue; both read well on the footer. They show 56 px tall in the footer and are the organisers' logos in the structured data. Genex's SVG is 125 KB even minified (its globe is hundreds of facets), so the footer uses a 6 KB WebP rendered from it (`public/brand/README.txt`). The **ASC logo is in place** (supplied 5 Nov 2026, `public/brand/asc-logo.svg`): header, countdown, footer and share image. Only Illustrator export clutter was removed (DOCTYPE, an empty layer, a stray 12-unit "™" text element); every shape and colour is unchanged. The favicon is the logo's own crescent and stars on the site's dark background. | `organizers[].logo` and `logoSize` in the config |
| 5 | ~~**Camp photos**~~ | **Added 7 Dec 2026** from the old astrospacecamp.com (before it is taken down). All 34 camp photos are archived full-size in `photos-original/` (not served); `npm run photos` makes 800/1600 px WebP copies in `public/photos/` with EXIF stripped. On the page: the 3 Learn/Build/Launch stages and the **gallery** (`photos.wall`: 3 highlights, then a grid that shows 8 and a "Show more" button). It holds 24 old-site photos plus the `asc-2026-*` photos added later on 7 Dec 2026. Any photo opens full size in a viewer (arrow keys or swipe to step, Esc to close; without JS it is a plain link to the file); gallery photos have no captions, so the viewer shows their alt text. `telescope-session` shows children who look younger than Grade 7, so it is on the Day Camp page instead; `sun-observation` was dropped from the wall because the original is only 627 px wide. Left out on purpose: the old site's four space backgrounds (stock/AI, not camp photos), the low-res or duplicate `art-workshop`, `planet-models`, `night-sky-gazing`, `red-team`, and `starman-team`. **Films:** three click-to-play films (nothing loads from YouTube before play): the 2025 Flashback and the new Short side by side in Crew, and SSERD Decadal Journey under the track record. Titles, dates and lengths are YouTube's own. The Flashback still is YouTube's thumbnail with its black letterbox bars cropped off. Alt text was written from looking at each photo; captions are deliberately generic (no years or places), since the old site did not say which edition each photo is from. | `photos`, `videos`, `dayCamp.photo` in the config |
| 6 | **Testimonials** | None found in any reachable source; the only one surfaced belonged to an unrelated London camp. The Crew section shows an invitation to share a story instead of quotes. **Lead (7 Dec 2026):** the old astrospacecamp.com shows several short five-star quotes from named students. They were not copied: ask the client whether they (and the families) are happy to reuse them. | `testimonials` in the config |
| 7 | **FAQ answers marked "To be confirmed"** | Supervision ratio, phone policy, medical support, refunds and the packing list are not in the brief, so they say "to be confirmed" and route to WhatsApp. **No ratio or policy was invented.** | `faq[].confirmed` |
| 8 | **Register link: check it is the live form** | Set 7 Dec 2026 to the client's Zoho form, so buttons now read "Register" and open the form. **The form's URL slug is `Testing`** (`…/form/Testing/formperma/…`); last year's was `AstroSpaceCamp2026`. Confirm this is the real 2027 form before launch. Pay link and newsletter endpoint are still `null` (the newsletter form is shown disabled). | `links` in the config |
| 8b | **Camp schedule link not published** | The client sent a Google Sheet as the "camp schedule". It needs a Google sign-in (it returns 401 to the public), and it carries the per-kit cost columns in §3b. So the batch cards link to the on-page itinerary instead (and select that batch's dates). To link a document, publish a version without cost columns that anyone can open and set `batches[].scheduleUrl`. | `batches[].scheduleUrl` |
| 8c | **Day Camp page** | Added 7 Dec 2026 at `/day-camp/` for Grades 3–6: "Details to be announced soon", with a WhatsApp "tell me when it opens" button. Linked from the nav, a card under the batches, the footer and a FAQ. It shares the sky poster, not `og.jpg`, because the share card carries the residential camp's headline. | `dayCamp` in the config, `renderDayCamp*` in `src/content/render.ts` |
| 9 | ~~**Day themes**~~ | **Resolved 6 Nov 2026.** All nine days now carry a real theme plus the Advanced/Basic split, from the client's batch sheet. **Updated 7 Dec 2026** from the client's newer sheet (same for both batches): day 7 is now Satellites (ground station / CubeSat) and day 8 Rocketry (recovery / C-class rockets), swapped from before; day 2 Advanced is "Astronomical instruments & astrophotography". | `itinerary`, `tracks` |
| 10 | ~~**Aircraft activities**~~ | **Resolved 6 Nov 2026.** The batch sheet names them: RC plane (Advanced) and chuck glider (Basic), both on day 5. Chips are now shown on the Aircraft card. | `disciplines[0].activities` |
| 11 | ~~**Highlights labelled "from previous editions"**~~ | **Resolved 6 Nov 2026.** The highlights are now this edition's actual nine-day programme, so the list is labelled simply "Camp highlights" and the previous-editions claim is gone. | `highlights`, `missionLog` in `src/content/render.ts` |

## 2. Conflicts between the brief and research

- ~~**Campus size.**~~ No longer relevant: the camp moved from the Agastya campus to Genex Space (§1, item 0).
- **2026 edition details** (history only, not used on the site). One listing says Bengaluru, 8–16 May 2026, 9 days; the camp site says Kuppam, 22–28 June 2026. Recorded in `research/notes/history.md`.
- **Genex Space as "ISRO educational content partner".** This is brief-given. I found no ISRO page naming Genex. SSERD *is* on ISRO's Space Tutor list ([ISRO](https://www.isro.gov.in/spacetutor.html)).
- **"India's longest-running residential space camp".** This claim comes from the brief. SSERD's brochure says "India's first Astro Space Camp" (2017); no source confirms "longest-running".

None of these stopped the build. The brief's facts were used and the conflicts are flagged here.

## 3. Found in research but deliberately not published
- An email address, `astrospacecamp@sserd.org`, appears in one search extract. It is not in the brief, so it was left out; `contact.email` is ready if you want it.
- Past fees: ₹20,000 in 2022, ₹30–37k in 2025, ₹48–50k in 2026. Not shown (2027 fees are now on the page).
- Social links: only the Facebook page (`facebook.com/astrospacecamp.sserd`) was confirmed by search, so only that is listed.

## 3b. Kit costing: INTERNAL, do not publish

**Newer sheet (7 Dec 2026, dated for Batch 1, 23 Apr – 1 May 2027).** Changes from the table below:
day 2 Advanced is "astronomical instruments / astrophotography" at ₹500 per kit and per student (was
astrophotography at ₹600); days 7 and 8 swapped (ground station / CubeSat on day 7, recovery /
C-class rockets on day 8), with the same costs. The sheet's totals are **₹3,865.75** (Advanced) and
**₹3,016.68** (Basic), but they leave out the Astronaut row (₹2,125) and the day-8 rockets row
(₹1,000 / ₹600); with every row the per-student cost is ₹6,990.75 and ₹5,741.68. The recovery-rocket
cost is highlighted in the sheet, so it may still be an estimate.

The older sheet follows.

From the client's batch sheet (6 Nov 2026). These are **cost of delivery per student**, not the camp fee.
They are recorded here only; **nothing in `src/` reads them and no figure reaches the page or the
schema.org data**. Publishing them would expose the margin between cost and fee (past fees were
₹48–50k in 2026, see §3).

The sheet is dated 8–16 May 2026 (last edition's run). The **activities carried over unchanged**;
only the dates were moved to the 2027 batches the client confirmed.

| Day | Advanced | Per kit | Per student | Basic | Per kit | Per student |
|-----|----------|--------:|------------:|-------|--------:|------------:|
| 1 | Experience centre / field trip | ₹0 | ₹0 | Experience centre / field trip | ₹0 | ₹0 |
| 2 | Astrophotography | ₹600 | ₹600 | Sky gazing / astronomical instruments | ₹500 | ₹500 |
| 3 | Rest | n/a | n/a | Rest | n/a | n/a |
| 4 | Astronaut | ₹2,125.00 | ₹2,125.00 | Astronaut | ₹2,125.00 | ₹2,125.00 |
| 5 | RC plane | ₹5,727 | ₹1,431.75 | Chuck glider | ₹800 | ₹800 |
| 6 | Meteorite hunting | ₹434.00 | ₹434.00 | Meteorite hunting | ₹434.00 | ₹434.00 |
| 7 | Recovery rockets | ₹1,000.00 | ₹1,000.00 | C-class rockets | ₹600 | ₹600 |
| 8 | Ground station | ₹1,500 | ₹1,500 | CubeSat | ₹2,565.36 | ₹1,282.68 |
| 9 | Closing day | n/a | n/a | Closing day | n/a | n/a |
| **Total per student** | | | **₹4,965.75** | | | **₹3,616.68** |

Two figures in the sheet imply kit sharing rather than one kit per student: the RC plane
(₹5,727 ÷ 4 = ₹1,431.75) and the CubeSat (₹2,565.36 ÷ 2 = ₹1,282.68). Worth confirming the
intended group sizes before these numbers are used for pricing.

## 4. Assumptions I made
- **Altitude labels in Subjects** are general reference figures, not from the research notes: airliner cruise ≈ 11 km (~35,000–40,000 ft); the Kármán line at 100 km (the FAI's boundary of space); low Earth orbit ≈ 400 km (the ISS's altitude); orbital speed in LEO ≈ 7.7 km/s, shown as "7–8 km every second". Edit them in `disciplines` if the team prefers other figures.
- **The hero sky is drawn for 21:00 IST** on each batch's first date (`sky.nightOneTime`): 23 Apr 2027 and 25 Jun 2027, for Bengaluru. Since 8 Dec 2026 no copy refers to it.
- **The horizon silhouette is stylised.** It is procedural (it was drawn for Kuppam's hills and kept as a generic skyline); trees and rooftops at the city venue are not modelled.
- **Featured sky direction:** Batch 1 looks at 172° (Southern Cross and Centaurus); Batch 2 at 130° (the rising full Moon and Scorpius). Change with `batches[].skyViewAzimuth`.
- **Moon drawn at 2× true size** so it reads on a phone; positions are true.
- **City glow** drawn as a faint warm band on every horizon, since the venue is inside Bengaluru (it used to be a dome toward Bengaluru, 287° from Kuppam).
- **Schema.org has no "tentative" event status.** The JSON-LD uses `EventScheduled`. While `batches[].tentative` was true it also appended "(tentative dates)" to the name and prefixed "Tentative dates, to be confirmed" to the description; both are gone now that the dates are confirmed. Setting the flag back to true restores them.
- **`typicalAgeRange` 12–18** is inferred from Grades 7–12.
- **JSON-LD start/end times** use 09:00 on the first day and 17:00 on the last day (IST) because schema.org needs a time. The real arrival and departure times are unknown (`renderHead` in `src/content/render.ts`).
- **The venue map** is a schematic (airport to the north, HSR Layout in the south-east), labelled "not to scale", with an "Open in Google Maps" link built from the street address.

## 5. What was tested, and how

| Check | Result | How |
|---|---|---|
| Sky maths | **≤ 24.5″** worst error vs astronomy-engine across 18 star/time cases | `npm run sky:verify` (fails the run if any error exceeds 3′) |
| Moon/planet positions, moonrise, darkness | Computed by astronomy-engine at build time from the config dates | `src/content/ephemeris.ts` |
| `npm run build` | Clean: typecheck + Vite, no warnings | |
| `npm run dev` | Starts clean | |
| Lighthouse desktop | **Perf 76–100, A11y 100, Best Practices 100, SEO 100**; LCP 0.2 s, CLS 0 | Lighthouse 13.6 against `vite preview` |
| Lighthouse mobile, live sky | **Perf 72–78, A11y 100, BP 100, SEO 100**; LCP 0.8–1.1 s, CLS 0.003, TBT 1.0–2.1 s | Same |
| Lighthouse mobile, no live sky (`?nosky`) or reduced motion | **Perf 97–100**, A11y/BP/SEO **100**, TBT 0–110 ms | Same |
| JS before 3D | **≈ 80 KB gzip** (budget 300 KB). The 3D chunk is 230 KB gzip; sky data 113 KB; total 3D < 2 MB | Build output |
| Widths 360 / 390 / 768 / 1440 | Dates, grades, venue, Register and WhatsApp are all above the fold at 360×740 | Playwright screenshots (`docs/screenshots/`) |
| Reduced motion | Designed static version: poster sky, no preloader, no Lenis/pins/scrub, poster crossfade on batch switch | Playwright `reducedMotion: 'reduce'` |
| JS disabled | Full content readable; batch switching still works (radio inputs + CSS `:has()`); FAQ works (`<details>`) | Playwright `javaScriptEnabled: false` |
| WebGL unavailable / failure | Poster of the same sky stays; a console error explains why | `?nosky`, and the code path on init failure |
| Slow GPU | Frame governor drops to 1× pixel ratio, then hands back to the poster | Observed live in this container |
| Keyboard | Logical tab order; visible focus; arrow keys switch batch; FAQ Escape returns focus; mobile menu traps focus and Escape closes | Scripted Playwright checks |

### Why Lighthouse mobile is below 90 with the live sky (read this)
This container has **no GPU**. Chromium renders WebGL through SwiftShader, a software rasteriser, so WebGL context creation, shader linking and every frame run on the CPU. That shows up as main-thread blocking. Evidence that the cost is the software GPU, not the page:
- Our JavaScript per frame measured **0.3–6 ms** under 4× throttle; the ~140 ms frame tasks are native GL work.
- The same page with `?nosky` scores **100** (TBT 20 ms).

Part of the cost is **real** on low-end phones, though: evaluating the three.js WebGPU build (~840 KB minified) under a 4× CPU slowdown. Mitigations already in place:
- The sky loads behind the countdown, while no one is interacting.
- Shaders compile one object at a time with yields between them.
- The governor hands slow devices back to the poster.
- Low-memory, Save-Data and 2G devices never download three.js at all.

**Decision lever:** set `sky.liveOnMobile: false` and phones get the poster of the same computed sky, which scored 97–100. The default follows the brief (live sky on mid-range Android). **Please run Lighthouse on a machine with a real GPU** and on a real ₹15k Android before deciding.

### Not tested (could not be, here)
- **The WebGPU backend.** Headless Chromium here has no WebGPU adapter, so everything ran on three.js's automatic **WebGL 2 fallback**. That covers the brief's "test once with `forceWebGL: true`" (also available as `?webgl`). The WebGPU path is untested.
- Real Android devices, real 4G, Safari and Firefox. `:has()` and `::details-content` degrade gracefully, but this is unverified on those engines.
- Frame rate at 60 fps on a mid-range phone, and the 6× throttle scroll test with a real GPU.

## 6. Brief items not built, or built differently
- **Crew photo wall: WebGL hover distortion is not built.** Real photos arrived on 7 Dec 2026 (they get a CSS hover for now). It's worth adding once real photos land; the DOM-synced plane technique is in the motion notes.
- **No post-processing pass.** Star glow and film grain are done inside the materials (the brief allowed "at most subtle bloom + grain"). This is cheaper on mobile and avoids a full-screen pass.
- **No sound.** Optional per the brief; nothing to make opt-in.
- **Date readout "scramble" on batch switch** was replaced with a plain switch, to keep one signature moment.

## 7. Data credits and licences
- Stars: HYG database v3.7, CC BY-SA ([astronexus](https://astronexus.com/hyg)). The derived `public/sky/stars.bin` is under the same licence.
- Constellation lines and Milky Way contours: d3-celestial, BSD-3-Clause, Olaf Frohn.
- Ephemeris: Astronomy Engine, MIT (build time only).
- Fonts: Anek Latin (Ek Type) and Inter, SIL OFL 1.1. Licences are in `public/fonts/`.

The on-page credit line was removed from the footer on request (2026-11-06). Attribution now
lives in `public/credits.txt`, served at `/credits.txt` and linked from nowhere: no page shows
it, but it travels with every deploy, so the CC BY-SA (HYG) and BSD-3 (d3-celestial) obligations
are met whether or not this repo stays public. It also carries the MIT notices for three.js and
Lenis, which ship inside the bundle and had never been credited anywhere.

`credits.txt` is written by hand, so it goes stale quietly. Re-read it when a runtime dependency
changes version in `package.json`, or when `scripts/build-sky-data.mjs` changes where the sky
data comes from. The BSD-3 text in it is copied from `scripts/data/d3-celestial-LICENSE.txt`,
which matches upstream as of 2026-11-06.
