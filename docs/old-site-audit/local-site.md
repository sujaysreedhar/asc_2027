# Local site audit: Astro Space Camp 2027 (F:\reactapps\GenexSpace\asc_2027)

Read-only audit, 7 Dec 2026. HEAD = `9ef293b` (Serve the third-party notices at /credits.txt, 6 Nov 2026). 9 commits total; remote `github.com/sujaysreedhar/asc_2027`. Nothing was edited, built, installed or committed. A `dist/` from 6 Nov 18:58 already exists (gitignored) and matches HEAD; its section ids were used to confirm the render order.

**Untracked files that showed up while this audit was running** (`git status` was clean when it started; probably from the parallel crawl of the old site). The config references none of them yet:
- `photos-original/`: 34 real-looking camp photos (for example `rocket-launch.png`, `glider-testing.jpg`, `night-sky-gazing.jpg`, `group-photo.jpg`, `hal-visit.png`, `spacesuit-costumes.jpg`). Sizes run from 627x836 to 1920x1280, and files from 76 KB to 3 MB (the PNGs are 1.2 to 3 MB). Most are over the 300 KB / 1600 px guideline.
- `public/brand/genex-logo.svg` (224 KB) and `public/brand/sserd-logo.svg` (26 KB). Their names differ from what `public/brand/README.txt` expects (`genex-space.svg`, `sserd.svg`).
- `public/newassets/`: an empty directory.

---

## 1. Page structure

### Architecture in one paragraph
`index.html` is a shell that holds only two markers: `<!--asc:head-->` (index.html:6) and `<!--asc:body-->` (index.html:22). There is also an inline pre-paint script (index.html:10-18). It adds `.js`, adds `.is-repeat` when sessionStorage `asc-visited` is set, and adds `.is-reduced`. At build and dev time, the Vite plugin `campContent()` (vite.config.ts:13-30) calls `renderHead(camp, ephemeris)` and `renderBody(camp, ephemeris)` from `src/content/render.ts`. Those turn `src/content/camp.config.ts` into static HTML, so the whole page is readable with JS off. `src/main.ts` then layers behaviour on top:
- With reduced motion, it runs only `initBasics()` (main.ts:25-26).
- Otherwise, `full()` lazy-loads Lenis, the GSAP section choreography, the preloader and the hero motion (main.ts:31-98), and loads the live Three.js sky after first paint.
- If any of that throws, it removes `.js-ready` and the preloader and shows the static page (main.ts:92-97).

### Render order (`renderBody`, render.ts:580-599)

| # | Element / anchor | Heading (h1/h2) | Purpose | Builder |
|---|---|---|---|---|
| 0 | `a.skip-link` → `#main` | n/a | Skip link | render.ts:582 |
| 1 | `div.preloader[data-preloader]` (aria-hidden) | n/a | "T-10" countdown | `preloader()` render.ts:115-127 |
| 2 | `header.site-header[data-header]` | n/a | Fixed header | `header()` render.ts:92-113 |
| 3 | `section.hero#top` | h1 "This is the sky your child will see on night one." (hard-coded) | Live or poster sky for night one at 21:00 IST. Eyebrow "Astro Space Camp 2027 · 11th year", subline, facts (Grades 7–12 · 9 days · 8 nights, residential · Kuppam, Andhra Pradesh), batch radio toggle (dates), Register interest and Ask on WhatsApp CTAs, HUD readout (date/time, 12.75° N 78.34° E), sr-only sky summary | `hero()` render.ts:129-189 |
| 4 | `section.ascent#ascent` | "India’s longest-running residential space camp for school students." | Kicker "Ascent", organiser lede, 4 stats with count-up | `ascent()` render.ts:191-210 |
| 5 | `section.subjects#subjects` | "From the runway to the stars." | 4 subject cards ordered by altitude, with icons and activity chips, plus an "Across all four" line | `subjects()` render.ts:220-242 |
| 6 | `section.lbl#lbl` | "Learn → Build → Launch." | Method: 3 stage cards, each with a photo slot. Pinned on desktop | `lbl()` render.ts:244-269 |
| 7 | `section.log#mission-log` | "Nine days, eight nights under a real sky." | Itinerary: highlights chips, Advanced/Basic track definitions, 9 day cards with per-batch dates and computed moonrise/darkness, "Switch batch" link. Horizontal scrub on desktop | `missionLog()` render.ts:287-333 (+ `dayTheme()` 272-285) |
| 8 | `section.ground#ground-station` | "Where your child will live for nine days." | Venue, travel, safety: schematic SVG route map plus facts list (Venue, Getting there, Stay & food, Safety, What’s included) | `groundStation()` render.ts:335-369 |
| 9 | `section.crew#crew` | "A decade of crews before yours." | Photo wall (8 placeholder slots) plus testimonials, or a "Share your story" invitation | `crew()` render.ts:371-390 |
| 10 | `section.batches#batches` | "Choose your mission." | Two "mission patch" batch cards (dates, meta, per-track price tables, Register for Batch N, optional Pay now) plus "Every batch includes" | `batches()` render.ts:392-449 |
| 11 | `section.faq#faq` | "Before you say yes." | 9 `<details>` Q&As, with a "To be confirmed" tag where unconfirmed, plus a WhatsApp link | `faq()` render.ts:451-468 |
| 12 | `footer.reentry#contact` | h2 "See you under the Kuppam sky." | Re-entry footer | `footer()` render.ts:470-499 |
| 13 | `div.dock[data-dock]` | n/a | Mobile bottom dock: Register interest + WhatsApp icon. JS only, below 64em, shown after the hero CTAs scroll away | `dock()` render.ts:501-507, ui/basics.ts:104-113 |

Section copy is split between two files. The **kicker, h2 and lede of every section are hard-coded in render.ts**, as are the hero h1, the map SVG labels and the ground-station fact sentences. Lists and data come from camp.config.ts.

### Header (render.ts:92-113)
- Brand: `asc-logo.svg` plus the year "2027", linking to `#top`.
- Nav `#site-nav` (aria-label "Sections"). Six items:

| Label | href |
|---|---|
| Subjects | `#subjects` |
| Method | `#lbl` |
| Itinerary | `#mission-log` |
| Venue & safety | `#ground-station` |
| Batches & fees | `#batches` |
| FAQ | `#faq` |

- **Not in the nav:** `#ascent`, `#crew`, `#contact`.
- Actions: a "Register interest" pill (`data-register`, magnetic) and a `menu-toggle` button that stays hidden until JS.
- Below 64em the nav becomes a full-screen overlay (main.css:240-248). It traps focus, Escape closes it, and Lenis stops while it is open (ui/basics.ts:8-41).
- The header goes solid after 40 px of scroll (sections.ts:198-201).

### Footer (render.ts:470-499)
- Heat-glow h2 "See you under the Kuppam sky."
- CTAs: "Register interest" (lg) and a WhatsApp button showing `+91 81476 19141`.
- Grid:
  - "Organised by": Genex Space (ISRO educational content partner) × SSERD (ISRO Space Tutor). Text wordmarks, because `organizers[].logo` is null.
  - "Mission updates by email": a newsletter form. Disabled, with the message "Email sign-up opens soon. Until then, WhatsApp us for updates."
  - "Follow": Facebook only.
- Base: ASC logo, "© 2027 Genex Space × SSERD" and a live "Kuppam now: HH:MM IST" clock (ui/basics.ts:94-101).
- **No email, address, legal, privacy, refund or credits links.** `/credits.txt` is served but linked from nowhere, on purpose.

### Preloader
`preloader()` (render.ts:115-127) shows the ASC logo, a HUD line "2027 · Grades 7–12 · Kuppam", a "T−10" counter, a progress bar and a status line. Status messages include "Aligning star catalogue", "Loading type", "Developing star chart", "Loading flight software" and "Ignition".
- It appears only on the first visit of a session, with JS on and motion allowed (main.css:264-273).
- CSS failsafe: it hides itself after 7 s if the bundle never runs.
- JS caps the hold at 4 s (`MAX_MS`, src/motion/preloader.ts:9).

### Modals / dialogs
**None.** There is no `<dialog>`, lightbox, iframe or video anywhere in `src/` (grep for iframe|video|youtube|vimeo|lightbox|dialog|modal finds nothing). The only overlays are the preloader and the mobile nav.

### CTA destinations
All 6 `data-register` buttons (header, hero, two batch cards, footer, dock) resolve through `registerHref()` (render.ts:39-45). The lookup order is `batches[].registerUrl` → `links.register` → **WhatsApp `wa.me/918147619141` with a pre-filled message**. All of those are null today, so **every Register button opens WhatsApp**. The secondary CTA everywhere is `whatsappHref()` (render.ts:36-38).

### Screenshots (docs/screenshots, 16 files)
Order: 01 preloader → 02/03 hero batch 1/2 → 04 subjects → 05 lbl → 06 itinerary → 07 batches → 08 footer (desktop). Then 09 hero → 10 subjects → 11 lbl → 12 itinerary → 13 ground station → 14 batches (mobile), 15 reduced-motion mobile and 16 no-JS desktop.

**The screenshots are stale (they predate 6 Nov).** 16-no-js-desktop shows "Tentative" badges and old dates (27 Apr – 5 May, 20 – 28 Jun 2027). 08-footer-desktop still shows the sky-credit paragraph that commit 9674d5b removed. There are no shots of ascent, crew or FAQ. They come from `scripts/deliverable-shots.mjs`, and the scroll stops in `scripts/journey.mjs` list every section id.

---

## 2. Content inventory (`src/content/camp.config.ts`)

Legend: **NULL**, **EMPTY**, **TBC**, **PLACEHOLDER**, **UNUSED** (set but never rendered), **UNVERIFIED** (per NOTES.md).

### Identity
| Field | Line | Value |
|---|---|---|
| name / shortName | 66-67 | 'Astro Space Camp 2027' / 'Astro Space Camp' |
| year | 68 | 2027 |
| since | 69 | 2017. **UNUSED** in render (the stat note "since 2017" is a separate string) |
| edition | 70 | 11. Rendered as `${edition}th year` (render.ts:165). The "th" suffix is hard-coded |
| organizers[0] | 73 | Genex Space, role 'ISRO educational content partner', url https://genex.space, **logo NULL**. The role is brief-given and unverified (NOTES §2) |
| organizers[1] | 74 | SSERD, fullName 'Society for Space Education Research and Development' (**UNUSED**), role 'ISRO Space Tutor', url https://sserd.org, **logo NULL** |
| brand.ascLogo / ascLogoSize | 79-81 | '/brand/asc-logo.svg', 3309×608 (in place) |
| format | 84 | residential true, 9 days, 8 nights |
| grades | 85 | 7–12 |

### Batches / dates (87-90)
| id | label | start | end | tentative | skyViewAzimuth | registerUrl |
|---|---|---|---|---|---|---|
| batch-1 | Batch 1 | 2027-04-23 | 2027-05-01 | false (confirmed 6 Nov) | 172 | **NULL** |
| batch-2 | Batch 2 | 2027-06-25 | 2027-07-03 | false | 130 | **NULL** |

### Tracks and fees (96-121)
| Track | line | earlyBird | regular |
|---|---|---|---|
| advanced / Advanced | 'Astrophotography, a radio-controlled aircraft, recovery rockets and a working ground station.' | **amount NULL, until NULL** | **amount NULL** |
| basic / Basic | 'Sky gazing with real instruments, a chuck glider, C-class rockets and a CubeSat build.' | **amount NULL, until NULL** | **amount NULL** |

`fees`: currency 'INR', pendingMessage 'Fees announcing soon'. While every amount is null, each price cell shows **"TBD"** and the patch shows "Fees announcing soon. Register interest and we’ll message you first." No `offers` key is emitted in the JSON-LD. Five values are needed (NOTES §1 #1).

### Venue (123-137)
- name: Agastya International Foundation campus
- town / district / state / country: Kuppam / Chittoor / Andhra Pradesh / IN
- campusArea: '200-acre campus'. **Conflict:** Wikipedia says ~172 acres (NOTES §2, comment at line 129).
- darkSkies: true (**UNUSED**)
- lat/long: 12.75 / 78.34
- pickup: 'Pickup and drop from Bengaluru on request'
- airport: Kempegowda International Airport, Bengaluru (BLR)
- rail: Kuppam railway station (KPN)
- **There is no street address, Google Maps link or travel time anywhere.** The map is labelled "schematic, not to scale".

### Sky (140-147)
nightOneTime '21:00', utcOffset '+05:30', timezoneLabel 'IST', liveOnMobile true. This is a decision lever: false serves phones the poster (NOTES §5).

### Copy blocks
- heroSubline (150): 'They’ll build rockets, design satellites, learn how aircraft fly, and learn to read this sky.'
- disciplines (156-193), each with title, altitude, altitudeNote, line, body and activities:
  - Aircraft, ≈ 11 km: RC plane build & flight test; Chuck glider build & flight test
  - Rockets, 100 km (Kármán line): Recovery rockets; C-class model rockets
  - Satellites, ≈ 400 km: CubeSat build; Ground station build & live satellite tracking
  - Astronomy, light-years: Astrophotography; Night sky gazing & astronomical instruments; Meteorite hunting
- The altitude figures are assumptions (NOTES §4).
- acrossSubjects (195): Astronaut-style training · Live experiments & simulations · Guest speakers from the space sector.

### Stats (197-202)
11 "years running" (since 2017) · 2000+ students (across previous camps) · 50+ camps (completed) · 20+ scholarships (awarded). The figures come from the brief; the 2025 site and SSERD brochure corroborate them.

### LBL method (204-223)
- Learn: 'Understand how it works before you touch it.'
- Build: 'Make the model. Make the experiment.'
- Launch: 'Fly it, operate it, analyse what happened.'

Each has a body sentence.

### Highlights (225-235), 9 chips
Experience centre & field trip · Astrophotography & night sky gazing · Astronaut training · RC plane & chuck glider builds · Meteorite hunting · Recovery & C-class rockets · CubeSat build · Ground station & live satellite tracking · Guest speakers from the space sector.

### Inclusions (237-246), 8 items
Training · Certificate of participation · All materials & DIY kits · Boarding · Vegetarian food · Genex Space Store vouchers · Goodies · 24/7 security. They render twice, in Ground station and in Batches.

### Itinerary (252-262), all 9 days filled (resolved 6 Nov)
| Day | theme | Advanced | Basic |
|---|---|---|---|
| 1 | Experience centre & field trip | shared | shared |
| 2 | Under the night sky | Astrophotography | Sky gazing & astronomical instruments |
| 3 | Rest day | shared | shared |
| 4 | Astronaut training | shared | shared |
| 5 | Principles of flight | RC plane build & flight test | Chuck glider build & flight test |
| 6 | Meteorite hunting | shared | shared |
| 7 | Rocketry | Recovery rockets | C-class rockets |
| 8 | Satellites | Ground station build & live tracking | CubeSat build |
| 9 | Closing day | shared | shared |

Each card also shows per-batch dates and computed moonrise/darkness from the build-time ephemeris. **There are no daily times or arrival/departure times.** The JSON-LD assumes 09:00 and 17:00 (NOTES §4).

### FAQ (264-310), 9 items: 4 confirmed, **5 TBC**
| # | Question | confirmed |
|---|---|---|
| 1 | Is the camp safe? Who looks after the students? | true |
| 2 | What is the student-to-staff ratio? | **false (TBC)**: "will publish ... Ask us on WhatsApp" |
| 3 | What will my child eat? | true |
| 4 | Can students keep their phones? | **false (TBC)** |
| 5 | What happens if my child falls ill? | **false (TBC)** |
| 6 | What is the refund and cancellation policy? | **false (TBC)**: "will be published together with the fees" |
| 7 | What should we pack? | **false (TBC)** |
| 8 | How do we get to Kuppam? | true |
| 9 | Are the dates final? | true ("Yes. Both batches are confirmed ...") |

### Contact (312-317)
- whatsapp '918147619141' / display '+91 81476 19141'. **UNVERIFIED** ("VERIFY BEFORE LAUNCH", NOTES §1 #3).
- email **NULL**. Note that `contact.email` is **not referenced anywhere in render.ts**, so setting it would currently show nothing. `astrospacecamp@sserd.org` was found but deliberately left out (NOTES §3).

### Links (319-329)
- register **NULL** (falls back to WhatsApp)
- pay **NULL** (no "Pay now" button)
- newsletterEndpoint **NULL** (form disabled)
- socials: only `{ Facebook, https://www.facebook.com/astrospacecamp.sserd/ }`. **No Instagram, YouTube, LinkedIn or X.**

### Photos (332-346): all 11 slots are **PLACEHOLDER** (`src: null`, `alt: ''`)
- `learn` 'Learn stage: classroom session'
- `build` 'Build stage: rocket assembly'
- `launch` 'Launch stage: on the pad'
- `wall[0..7]`: Rocket launch, Ground station, Night sky session, Payload team, Meteorite hunt, Graduation, Campus, Guest speaker.

### Testimonials (349)
**EMPTY ARRAY** `[] as Array<{quote,name,detail}>`. While it is empty, Crew shows "Were you at a previous Astro Space Camp? ... Share your story" (WhatsApp).

### Site / SEO (351-358)
- url: https://www.astrospacecamp.com
- title: 'Astro Space Camp 2027: rockets, satellites, aircraft & astronomy | Grades 7–12, Kuppam'
- description: a long one; the meta description is 280+ characters
- ogImage: '/og.jpg' (rendered from the sky)
- locale: en_IN

### Not present at all (no field, no section)
- Mentors, team, instructors or guest-speaker names
- Partners or sponsors beyond the two organisers
- Press, media, awards
- Gallery beyond the 8-slot crew wall
- Video
- Scholarships detail (only the stat)
- Eligibility beyond "Grades 7–12" (no age, selection or prerequisites; no age/eligibility FAQ)
- Registration form fields, documents and deadlines (only `earlyBird.until`)
- Legal pages: privacy, terms, refund/cancellation (only FAQ #6)
- Past editions / history page
- School / group-booking info
- Blog or news

---

## 3. Media support

**What exists today**
- `photo()` helper (render.ts:57-67). With `src` set it emits `<figure class="photo"><img src alt [width height] loading="lazy" decoding="async" sizes=…><figcaption>`. With `src: null` it emits a labelled slot: a grid frame with a crosshair, a "Photo slot · X" tag and "(camp photo to be added)".
- It is used in two places: the **3 LBL stage photos** (render.ts:248) and the **Crew photo wall** with 8 items (render.ts:372, 387). The wall is a CSS-columns masonry: 2 columns, 3 at 48em, 4 at 80em (main.css:559-573). Placeholder frames cycle aspect ratios 4/5, 1 and 4/3.
- Motion:
  - Crew wall clip-path reveal staggered `from: 'center'` (sections.ts:159-169)
  - LBL photo clip reveal (sections.ts:68, 97)
  - CSS hover `scale(1.03)` on wall frames (main.css:568)
- **Gaps in the real-image path:**
  - `sizes` is emitted **without `srcset`**, so it has no effect.
  - There is no `<picture>` and no AVIF/WebP variants.
  - `width`/`height` are optional, so leaving them out risks CLS.
  - Every `alt` in the config is currently `''`.
- **No gallery page or lightbox. No video component of any kind.** The WebGL hover distortion for the wall was deliberately not built (NOTES §6, motion-script §6).

**public/photos/README.txt** (all four lines)
> Real photos from previous Astro Space Camp editions only (no stock, no AI-generated people). Recommended: JPEG/WebP, long side 1600px, under 300 KB each. Then set camp.photos.<slot>.src (and alt, width, height) in src/content/camp.config.ts. Slots: learn, build, launch, wall[0..7].

- **Nothing about consent**: no consent, release or minors policy in the README or anywhere else in the repo.
- **No naming convention** beyond the config example `'/photos/build-01.jpg'` (camp.config.ts:57).

**Image pipeline that can be reused**
- `sharp` 0.35.5 is a devDependency.
- `scripts/render-posters.mjs:49-58` shows the house pattern:

  ```js
  sharp(buf).resize(w)
    .avif({ quality: 58, effort: 6 })  // → name-800.avif / name-1600.avif
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  ```

  The posters are then served through `<picture>` with AVIF `<source>`, a JPEG `srcset` at 800w/1600w, `sizes="100vw"`, explicit width/height, and `fetchpriority` on the first one only (render.ts:153-158). This is the template for a photo pipeline.
- `scripts/build-sky-data.mjs:129` also uses sharp.
- There is **no script for camp photos yet**.
- **Playwright is not in package.json.** The scripts `require('playwright')` from a global install.

**Headers / CSP**: `public/_headers` in full:

```
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/sky/*
  Cache-Control: public, max-age=604800
/posters/*
  Cache-Control: public, max-age=86400
```

- **There is no Content-Security-Policy, no X-Frame-Options, no Permissions-Policy or Referrer-Policy**, in `_headers` or as a `<meta http-equiv>` in index.html. **Nothing blocks YouTube or Vimeo iframes or external images today.**
- If a CSP is added later, it must allow:
  - `frame-src https://www.youtube-nocookie.com https://player.vimeo.com`
  - `img-src https://i.ytimg.com`
  - `wa.me` links (no CSP impact)
  - the inline pre-paint `<script>` (index.html:10-17)
  - the inline `<style>` and JSON-LD emitted by renderHead (render.ts:576-577). Those would need hashes or `'unsafe-inline'`.
- There is no cache rule for `/photos/*` or `/brand/*`, so add one if photos are added.
- No `netlify.toml`, `vercel.json` or `wrangler.toml` exists.

---

## 4. Constraints a new section must respect

**Placement (important)**
- The live sky canvas is `position: fixed` behind hero, ascent and subjects (main.css:676).
- The camera "ascent" tilt is scrubbed from `.hero` to the **bottom of `#subjects`** (hero.ts:99-109).
- The sky stops rendering and is hidden once `#subjects` scrolls past (hero.ts:115-121).
- The `.ascent` and `.subjects` backgrounds are semi-transparent gradients (main.css:389-406).
- So a new section must go **after `#subjects`** with an **opaque background**. Inserting earlier breaks the tilt and the covering logic.
- Backgrounds currently alternate base and surface:
  - lbl, log, crew, faq use `--c-base`
  - ground, batches use `--c-surface`
  - the footer uses `#070509`

**How render.ts builds a section (pattern to copy)**

```ts
function gallery(camp: Camp): string {
  return `<section class="gallery" id="gallery" aria-labelledby="gallery-title">
  <div class="gallery__head">
    <p class="kicker" data-reveal>…</p>
    <h2 class="h2" id="gallery-title" data-split>…</h2>
    <p class="lede" data-reveal>…</p>
  </div>
  …${camp.something.map((x) => `…${esc(x.text)}…`).join('')}
</section>`
}
```

- Every config string goes through `esc()` (render.ts:9-10).
- External links use `${ext(true)}`, which gives `target="_blank" rel="noopener"`.
- Images go through `photo()`.
- Placeholders must be honest and labelled, following the `photo--slot` and `.tbc` patterns.
- Add the call to the `renderBody` array (render.ts:580-599). Add a nav `<li>` if wanted (render.ts:97-104).
- Add a type and field to camp.config.ts. The object is `as const`, so use `as Type[]` or `satisfies` the way existing fields do. Keep the plain-English comment style, since the file is meant for non-coders.
- Add a README "Editing content" table row (README.md:37-54).

**CSS (src/styles/main.css, 701 lines)**
- Layer order is tokens → fonts → base → components → sections → motion states (main.css:1-4).
- Add the new block, headed `/* ---------- Name ---------- */`, before "Mobile dock" (main.css:662).
- Add the section class to the shared padding list (main.css:383), its inner wrappers to the max-width list (main.css:384-385), and its `__head` to the head-grid list (main.css:386).
- Tokens (main.css:7-36):
  - Colours: `--c-base #05070d`, `--c-surface #0b1222`, `--c-raised #121a2e`, `--c-line`, `--c-line-strong`, `--c-ink #eef2fb`, `--c-muted #a3aec6`, `--c-telemetry #7cc4ff`
  - `--c-ignite #ff8a1f` is reserved for CTAs, the countdown and re-entry heat only
  - Layout: `--gutter clamp(16px, 4.5vw, 56px)`, `--maxw 1320px`, `--radius 16px`, `--section-y`
  - Eases: `--ease-out`, `--ease-mission`
- Rules: no gradients on UI chrome. Reuse `.kicker`, `.h2`, `.h3`, `.lede`, `.tbc`, `.link`, `.btn` (`--ignite`, `--ghost`, `--sm`, `--lg`, `--icon`), `.ticks`, `.badge`.
- Breakpoints in use: 30em, 40em, 48em, 64em (desktop nav), 72em, 80em.
- Type: **Anek Latin** for display and **Inter** for text, both self-hosted and subset (scripts/subset-fonts.py).
  - Display weights 500–750, `font-stretch` 75–125%; Inter 400–700.
  - The **display subset is only Basic Latin + Latin-1 + punctuation + ₹ → × ′ ″ −**. Diacritic names (ā, ś …) or `≈` set in the display face fall back to a system font. `≈` is already used in the subject altitude labels. Inter's subset includes Latin Ext-A and Latin Ext Additional.

**Motion (src/motion/sections.ts)**
- Generic hooks need no JS changes:
  - `data-reveal`: fade-up via `ScrollTrigger.batch` (sections.ts:32-38)
  - `data-split`: masked line reveal for headings (sections.ts:12-30)
  - `data-count-to`: count-up (sections.ts:41-59)
  - `data-magnetic`: buttons, desktop pointer only
- Their initial hidden states live only under `.js-ready` (main.css:691-694). JS-off and reduced motion never hide anything.
- For custom motion, add a function and call it in `buildSections()` (sections.ts:221-252):
  - Simple ones go after `patches()` (line 241-245).
  - Desktop/mobile variants go inside the `gsap.matchMedia` block (230-239) and return a cleanup.
- Setup is phased with `yieldToMain()` so no task runs long. The comment says "Order is DOM order, so pin spacing stays correct".
- Vocabulary (motion-script.md):
  - Animate only transform, opacity and clip-path.
  - Entrances use `expo.out` at about 1.1 s; transitions use the `mission` ease; scroll uses `scrub: 1`.
  - Staggers: 0.06 meta, 0.09 lines, 0.12 cards, `{ from: 'center' }` for photo grids.
  - **One signature moment (the hero). Everything else stays quiet.** LBL is "the one pinned chapter" (≤ 2.5 viewport heights), and mission-log also pins on desktop. Avoid adding another pin.
- Reduced motion never loads sections.ts (main.ts:25-26). Behaviour that must work in every mode (lightbox, video click-to-load, carousel buttons) goes in `src/ui/basics.ts` → `initBasics()` (basics.ts:125-133).
- In-page anchors are handled by `wireAnchors` (setup.ts:33-51), which uses Lenis plus header offset and moves focus.

**No-JS / fallbacks**
- The whole page must be readable from build-time HTML.
- Batch switching works without JS through radio inputs and `:has()` CSS generated in renderHead (render.ts:549-560, 577). Elements tagged `[data-batch="batch-x"]` show and hide per batch.
- The FAQ uses native `<details>`.
- The sky falls back to the AVIF/JPEG poster for no-WebGL, Save-Data, 2G, ≤2 GB RAM, ≤2 cores or `?nosky` (sky/boot.ts:12-23).
- Test switches: `?nosky`, `?webgl`, `?poster=batch-2[&og]`.

**Accessibility**
- Target is WCAG 2.2 AA. NOTES §5 reports Lighthouse A11y 100.
- Conventions:
  - `section[aria-labelledby]` pointing to an h2 id
  - Decorative SVG `aria-hidden focusable="false"`
  - `.sr-only` text for symbols (for example the arrows in the LBL heading)
  - `:focus-visible` telemetry ring
  - Skip link
  - Links keep a permanent faint underline (WCAG 1.4.1, main.css:132-143)
  - Buttons and targets are at least 44–48 px
  - Horizontal scrollers are focusable `role="region"` with an aria-label
  - Escape closes an open `<details>` and returns focus (basics.ts:43-52)
  - Count-ups keep the real number for screen readers
- Real photos must get meaningful `alt`. The placeholder frame is `aria-hidden`.

**Copy rules**
- **No em dashes** in copy, code or docs (commit bb48231). Use commas, colons or parentheses; `src/` currently has 0 em dashes.
- En dashes only in ranges (Grades 7–12, 23 Apr – 1 May). Typographic apostrophes (’) are used.
- Spelling: Indian/British ("organisers", "programme", "analyse").
- **Real photos only (no stock, no AI people), real quotes only.**
- **Never invent policies or figures.** Unknowns get "To be confirmed" and route to WhatsApp.
- Do not publish the kit costs (NOTES §3b), past fees, or the withheld email.
- Prices are formatted `₹48,000` via `toLocaleString('en-IN')`.

**Performance budgets (NOTES §5, research.md, vite.config.ts:34-42)**
- JS before 3D ≤ 300 KB gzip (currently ≈ 80 KB). The 3D chunk is ≈ 230 KB gzip, sky data 113 KB, total 3D < 2 MB. `chunkSizeWarningLimit: 900`, `assetsInlineLimit: 0`.
- LCP must stay the DOM hero headline (0.2 s desktop, 0.8–1.1 s mobile). Target CLS 0, so every image needs width/height.
- Lighthouse desktop 76–100 Perf. Mobile without the live sky scores 97–100.
- Photos: ≤ 1600 px long side, < 300 KB, lazy below the fold.
- Reduced-motion visitors download no motion code. Keep heavy embeds (YouTube) behind click-to-load facades so they never hit first load.

**SEO**
`renderHead()` (render.ts:511-578) emits:
- `<title>`, meta description, canonical `${site.url}/`
- OG tags (og.jpg 1200×630), twitter `summary_large_image`, theme-color
- **JSON-LD: an array of 2 `Event` objects** (one per batch). Each has location Place + geo, organizer Organizations, `typicalAgeRange 12-18`, and Offers only once a track has a regular price.

Missing:
- No `FAQPage`, standalone `Organization`/`EducationalOrganization`, `ImageObject`/`VideoObject` or `Review` schema.
- `public/sitemap.xml` lists only `https://www.astrospacecamp.com/` (weekly, no lastmod), and is static and hand-maintained.
- `public/robots.txt` is `Allow: /` plus the sitemap.

`<html lang="en-IN">`.

---

## 5. Documented open items / decisions (NOTES.md, README)

**NOTES §1 "Must resolve before launch"**
1. **Fees**: 5 values needed (early-bird amount and until-date, plus regular amount, per track). They show TBD everywhere.
2. ~~Dates~~: confirmed 6 Nov 2026 (23 Apr – 1 May, 25 Jun – 3 Jul 2027).
3. **WhatsApp number unverified.** Every Register button opens WhatsApp until a registration URL exists.
4. **Organiser logos missing** (Genex, SSERD). The ASC logo is in place. *New untracked `genex-logo.svg` / `sserd-logo.svg` have appeared but are not wired up.*
5. **Camp photos missing**: 11 labelled slots. *`photos-original/` has now appeared, untracked.*
6. **Testimonials**: none found. An invitation is shown instead.
7. **FAQ "To be confirmed"**: supervision ratio, phone policy, medical support, refunds, packing list.
8. **Register / Pay links and newsletter endpoint**: all null.
9. ~~Day themes~~, 10. ~~Aircraft activities~~, 11. ~~Highlights label~~: resolved 6 Nov.

**NOTES §2 conflicts**
- 200 vs ~172 acres.
- 2026 venue and dates conflict (history only).
- No ISRO page names Genex Space as a partner.
- "India’s longest-running" is brief-given; SSERD says "India’s first".

**NOTES §3 found but not published**
- `astrospacecamp@sserd.org`
- Past fees (₹20k 2022, ₹30–37k 2025, ₹48–50k 2026)
- Only Facebook confirmed among socials

**NOTES §3b**: internal kit costing. Do NOT publish.

**NOTES §4 assumptions**
- Altitude figures.
- Night one is 21:00 IST.
- The terrain silhouette is stylised; the Moon is drawn at 2×.
- JSON-LD times are 09:00 and 17:00.
- `typicalAgeRange` 12–18 is inferred.
- No road-time claim.

**NOTES §5 / decision lever**: `sky.liveOnMobile` (live sky scores 72–78 on mobile in a GPU-less container, the poster 97–100). The team should re-test on a real GPU and a ₹15k Android. WebGPU, Safari, Firefox and real devices are untested.

**NOTES §6 not built**: WebGL hover distortion on the crew wall (wait for real photos), post-processing, sound, date scramble.

**NOTES §7**: `credits.txt` is hand-maintained. Update it when runtime deps or sky data sources change.

**README**:
- Before go-live, set `site.url` if the domain differs, and run `npm run release` after any date or azimuth change to re-render the posters and OG image.
- Deploy targets are Cloudflare Pages, Netlify and Vercel, with Node 22.

**Additional issues found in this audit (not documented anywhere)**
- docs/screenshots are stale: tentative badges, old dates, the removed footer credit.
- research.md, research/notes/sky.md and motion-script.md still quote the old night-one dates (27 Apr / 20 Jun) and "Tentative" badges.
- `package.json` `sky:verify` runs `scripts/verify-sky-math.mjs`, but only `scripts/verify-sky-math.ts` exists.
- Playwright is required by `render-posters` / `shoot` / `journey` / `deliverable-shots` but is not a devDependency.
- `contact.email`, `since`, `organizers[1].fullName` and `venue.darkSkies` are never rendered.
- Testimonial markup (`.quotes`, `blockquote`, `.quote__who`, render.ts:374-376) has **no CSS** beyond max-width (main.css:384), so that path is unstyled and untested.
- `photo()` emits `sizes` without `srcset`.
- There are no legal pages (privacy, terms, refund), although the newsletter form will collect emails once enabled.
- No FAQPage structured data.
- The nav has no Crew or Contact link.

---

## 6. Files to touch

**(a) Photo gallery section** (or simply fill the existing Crew wall)
- `src/content/camp.config.ts`: `Photo` type (56-63), `photos` (332-346). Either extend `photos.wall` or add `gallery: Photo[]`.
- `public/photos/` (optimised files) and `public/photos/README.txt`.
- `src/content/render.ts`: `photo()` (57-67), to add `<picture>`/AVIF/`srcset`; `crew()` (371-390) or a new `gallery()`; `renderBody` (580-599); nav (97-104).
- `src/styles/main.css`: Crew block (559-573) or a new block, plus the shared lists (383-386).
- `src/motion/sections.ts`: `crew()` (159-169) or a new reveal, called in `buildSections()` (241-245).
- `src/ui/basics.ts`: only if a lightbox is added (it must work in every mode).
- New `scripts/` photo-encoding script (copy `render-posters.mjs:49-58`) and an npm script in `package.json`.
- `public/_headers`: `/photos/*` cache rule.
- `NOTES.md` item 5 and the README table row.

**(b) Video section**
- `src/content/camp.config.ts`: new `Video` type and `videos` field (provider, id, title, poster, duration).
- `src/content/render.ts`: new `videos()` that renders a static poster `<img>` plus an external link (works without JS); `renderBody`; nav.
- `src/ui/basics.ts`: click-to-load facade that swaps in a `youtube-nocookie.com` / `player.vimeo.com` iframe.
- `src/styles/main.css`: new block plus the shared lists.
- `src/motion/sections.ts`: optional reveal.
- `public/` poster thumbnails (self-hosted, to keep the no-third-party first load).
- `public/_headers`: only if a CSP is introduced (`frame-src` and `img-src` as in §3).
- Optional `VideoObject` JSON-LD in `renderHead` (render.ts:511-578).

**(c) FAQ section**: already exists.
- `src/content/camp.config.ts` `faq` (264-310), to add or confirm items.
- `src/content/render.ts` `faq()` (451-468).
- `src/ui/basics.ts` `faq()` (43-52).
- `src/styles/main.css` FAQ block (608-628).
- Optional: `FAQPage` JSON-LD in `renderHead` (render.ts:511-578), and FAQ grouping or categories in the type.

**(d) Testimonials**: data path exists.
- `src/content/camp.config.ts` `testimonials` (349). Extend the type if you need a photo, rating, year or role.
- `src/content/render.ts` `crew()` (373-381).
- `src/styles/main.css`: **new `.quotes`, `.quote__who` and blockquote styles needed**; only the max-width at line 384 exists today.
- `src/motion/sections.ts`: optional reveal (add `data-reveal` to `li`s).
- Display-font subset (`scripts/subset-fonts.py`, then `npm run fonts`) if names with diacritics are set in Anek.

**(e) New standalone page**: not supported out of the box.
- `vite.config.ts`: add `build.rollupOptions.input` (only `index.html` is an entry today). Make `transformIndexHtml` dispatch per page; today it **throws** for any HTML without both markers (vite.config.ts:24-25) and always injects the homepage head and body.
- New `page.html` (or `page/index.html` for clean URLs) at the project root, with its own markers.
- `src/content/render.ts`:
  - New `renderPageHead()` / `renderPageBody()`, because the current head hard-codes the root canonical and the Event JSON-LD.
  - Reuse `header()` / `footer()`, but switch nav hrefs from `#subjects` to `/#subjects`. `wireAnchors` (setup.ts:33-51) only handles `a[href^="#"]`.
  - Add footer links to the new page (footer() 470-499).
- New lightweight entry, for example `src/page.ts`, that imports `./styles/main.css` and `initBasics()`. `main.ts` assumes the hero and sky exist: `heroIntro()` uses a non-null `[data-hero-title]`, and `bootSky()` throws without `[data-sky]`. Both would drop to the static fallback.
- `public/sitemap.xml`: add the URL.
- Fallback for simple legal pages: a plain HTML file in `public/` is copied verbatim. It gets no transform and no hashed CSS, so it would have to inline or duplicate styles.
