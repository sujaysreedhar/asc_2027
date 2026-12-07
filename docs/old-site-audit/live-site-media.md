# astrospacecamp.com: media inventory

Audited 2026-12-07. `https://astrospacecamp.com` redirects to `https://www.astrospacecamp.com/`. I only read the site: nothing was downloaded to disk and no forms were used. Image sizes come from each file's header, file sizes from the bytes served, and dates from EXIF where a file still has it.

## Key findings

- **It is not WordPress.** The live site is a single-page React app built with **Lovable** (Vite + React + Tailwind + shadcn/ui, with Embla carousels). It has one route (`/`); the "pages" are sections reached by anchor links. There is no `/sitemap.xml` or `/sitemap_index.xml` (both 404). `/wp-json/` only returns the app's own HTML shell, so there is no media API. `robots.txt` allows all crawlers.
- **The live site has little media in total:**
  - **36 gallery photos.** After removing near-duplicates, that is 34 distinct shots.
  - **1 hero image and 3 section backgrounds.** These are generic space art, not camp photos. The hero looks AI-generated.
  - **4 SVG logos.**
  - **4 embedded YouTube videos.**
  - **Nothing else:** no PDFs, no self-hosted video, no team or mentor headshots, no certificates, and no venue photos other than what appears in the gallery. The 8 testimonials have no photos (every one has `image:null`).
- **34 of the 36 gallery photos are already in this repo** at `F:\reactapps\GenexSpace\asc_2027\photos-original\`, byte-identical to the live files (MD5 verified). The two that are missing are both near-duplicates and can be skipped: `purple-batch` (a low-res version of `purple-team`) and `yellow-team` (another frame of `yellow-batch-full`).
- **3 of the 4 video titles on the live site are wrong.** For example, "Astro Space Camp 2024 Highlights" is actually a 29-second 2020 teaser. Details are in section 4.
- **The live link preview still uses Lovable defaults.** The `og:image` and `twitter:image` are Lovable's own promo card (`https://lovable.dev/opengraph-image-p98pqg.png`), and `/favicon.ico` is the Lovable heart.
- **5 gallery photos still carry EXIF GPS coordinates** (iPhone 12, taken 29 Apr to 3 May 2025). Strip the metadata before reusing them.
- **The footer's Instagram, Twitter and YouTube icons link to `#`**, so the live site links no social accounts at all.
- **Earlier versions of the site in the Wayback Machine hold more and better media than the live site** (Appendix A). That includes 3000px originals of camp photos from 2017 to 2024 (several are higher-res versions of live gallery images), three camp-report PDFs, speaker headshots and more videos.

---

## 1. Platform and hosting

| Item | Detail |
|---|---|
| Builder | Lovable. The JS bundle is `/assets/index-Dg47Fanl.js` and the CSS is `/assets/index-BQ6QYOk5.css`. A Lovable analytics script is loaded from `/__l5e/events.*.js`. |
| Hosting | Lovable hosting behind Cloudflare (`Server: cloudflare`, with an `x-deployment-id` header). |
| Media location | Every image is a Vite build asset at `https://www.astrospacecamp.com/assets/<name>-<hash>.<ext>`, served with `Cache-Control: public, max-age=31536000, immutable`. The hash in each filename changes whenever the file changes. |
| External media | YouTube embeds only, from `www.youtube.com/embed/<id>`. Nothing comes from Google Drive, Cloudinary, Instagram or any other CDN. |
| Responsive images | None. There is no `srcset` or `sizes`; each image exists in one size, at most 1920px. Gallery images use `loading="lazy"`; the hero and backgrounds load eagerly. |
| Gallery weight | The 36 gallery files total **28.8 MB**. The 7 PNG photos alone are **17.2 MB**. |
| Site history (Wayback) | 2017–18: a PHP site (`/ascimgs/small/img (N).jpg`, `poster.pdf`, `schedule.pdf`). 2019–2022: WordPress with Elementor and the "blo" theme (`/wp-content/uploads/2019–2021/...`). 2023–2025: a static Bootstrap site (`/assets/img/students/*.jpg`, `previous.html`, `residential.html` and so on). Since early 2026: the current Lovable app. None of the old media URLs work on the live server any more; they all return 404. |

---

## 2. Galleries

The live site has one gallery.

**Location:** home page, `#gallery` section. The badge reads "Previous Camps" and the heading reads "Memories From Space Explorers".

**Layout:** two auto-scrolling Embla carousels, with square `object-cover` thumbnails and a hover overlay that shows the `alt` text. Clicking a thumbnail opens a lightbox that shows the full image with its `alt` and `caption`. Carousel row 1 holds items 1–18 (advances every 3 s) and row 2 holds items 19–36 (every 3.5 s). The section background is `bg-nebula` (see section 3).

**Count:** 36 images, which is 34 distinct shots once near-duplicates are removed.

**Alt text and captions:** every image has both. The alt text is a short title and the caption is one sentence. Some captions are generic or inaccurate; for example, #12 is a batch photo captioned "Team building and space mission simulations".

**Resolution:** mostly 1920×1280 (3:2). There are 4 small iPhone exports (627–885px wide). 26 of 36 are at least 1600px wide.

**Where the years come from:** EXIF where it exists, or matching archived originals that have EXIF (Appendix A). For the rest, the year is inferred from T-shirt colour, marked "(T-shirt)": red = 2023 (EXIF 2023-04-23), yellow = 2024 (EXIF 2024-04-20), purple = 2025 (EXIF 2025-05-03, and the 2025 YouTube thumbnail shows the purple batch). Treat any year without EXIF as a best guess.

Base URL for every file below: `https://www.astrospacecamp.com/assets/`

| # | File | Alt / caption | Size | Bytes | What it shows | Year / evidence | Notes |
|---|---|---|---|---|---|---|---|
| 1 | `rocket-launch-fire-gb48N_bP.jpg` | Rocket Launch / Thrilling rocket launch moment | 1920×1280 | 284 KB | Water rocket mid-launch in an open dirt field, students watching from a distance | ? | Action shot; faces too far away to recognise |
| 2 | `rocket-team-field-ZdxbcVdZ.jpg` | Rocket Team / Team with their handmade rockets | 1920×1280 | 369 KB | About 20 students and mentors posing with bottle rockets in the field | ? | |
| 3 | `planet-models-Cq6PC_5b.jpg` | Planet Models / Creating scale models of the solar system | 627×836 (portrait) | 101 KB | Two girls laying out a solar-system model on a table | **2025-04-30** (EXIF, iPhone 12) | Low-res; **GPS in EXIF** |
| 4 | `sun-observation-DTks1Okp.jpg` | Sun Observation / Learning solar observation techniques | 627×836 (portrait) | 132 KB | Mentors projecting the sun from a telescope onto paper | **2025-04-30** (EXIF) | Low-res; **GPS in EXIF** |
| 5 | `diy-workshop-CHm7Awmo.jpg` | DIY Workshop / Hands-on electronics and building workshop | 885×1920 (portrait) | 610 KB | Students sitting on steps assembling a build | ? | Portrait only |
| 6 | `art-workshop-lHPnu7Hd.jpg` | Art Workshop / Space-themed art and craft activities | 836×627 | 92 KB | Students doing crafts at a table | **2025-04-30** (EXIF) | Low-res; **GPS in EXIF** |
| 7 | `yellow-batch-full-BboU25rp.jpg` | Yellow Batch / Full batch photo at the facility | 1920×1280 | 485 KB | Batch of about 45 in yellow T-shirts on a checkerboard courtyard, with a hill and dome behind | 2024 (T-shirt) | Best version of the yellow batch photo |
| 8 | `rc-plane-team-C158uTtk.jpg` | RC Plane Team / Team with their RC planes | 1920×1279 | 670 KB | Yellow-shirt team holding an RC plane overhead between stone pillars | **2024-04-20** (EXIF of archived original `IMG_7626.JPG`) | |
| 9 | `glider-testing-DeOumZJD.jpg` | Glider Testing / Testing handmade gliders | 1920×1280 | 338 KB | Students launching handmade gliders outdoors | ? | |
| 10 | `glider-models-CAmLPn5D.jpg` | Glider Models / Students with their glider models | 1920×1279 | 623 KB | Group of girls holding their glider models | ? | Close faces |
| 11 | `rocket-launch-DYgnVdHt.png` | Rocket Launch Day / Students launching rockets | 1920×1279 PNG | 2.88 MB | Large group holding rockets up in a field (a pose, not a launch) | ? | Probably the same scene as archived `IMG_1215/1216.jpg`; heavy PNG |
| 12 | `yellow-team-DbMA4zBT.png` | Yellow Team / Team building and space mission simulations | 1824×1215 PNG | 3.06 MB | Near-duplicate of #7: same batch and courtyard, a different frame | 2024 (T-shirt) | **Duplicate**; caption is wrong; not in `photos-original` |
| 13 | `rockets-batch-C1Dfjjke.jpg` | Rockets Batch / Students with their water rockets | 1920×1279 | 789 KB | Group under a white canopy with pink bougainvillea, holding rockets | ? (was the 2024 site's hero) | A **3000×2000 original** exists in the archive (`IMG_4211.JPG`) |
| 14 | `outdoor-learning-B_dwe6tp.jpg` | Outdoor Learning / Field trips and astronomy sessions | 1920×1280 | 320 KB | Students gathered on outdoor steps and a path | ? | |
| 15 | `team-building-CpuRdH9h.jpg` | Team Building / Collaborative project work with mentors | 1920×1280 | 254 KB | Red-shirt students building a frame structure on the floor | 2023 (T-shirt) | |
| 16 | `purple-batch-CIdXHr9L.jpg` | Purple Batch / Full batch photo at the space center | 836×627 | 129 KB | Purple-shirt batch in a columned stone hall with roll-up banners | **2025-05-03** (EXIF) | **Low-res near-duplicate of #21**; **GPS in EXIF**; not in `photos-original` |
| 17 | `fun-group-BVGU4bT7.jpg` | Fun Moments / Joyful moments at camp | 1920×1083 | 437 KB | Smaller purple-shirt group in the same hall, next to a banner | 2025 (T-shirt) | |
| 18 | `laptop-session-Di5UmJut.jpg` | Laptop Session / Coding and digital learning | 1920×1280 | 282 KB | Students around a laptop | ? | Close faces |
| 19 | `rockets-group-amphitheater-BYRatVzK.jpg` | Rockets Group / Group photo with rockets at amphitheater | 1920×1280 | 410 KB | Big group with rockets on amphitheatre steps | ? | |
| 20 | `rocket-assembly-xi3LZzBi.jpg` | Rocket Assembly / Assembling model rockets | 1920×1280 | 397 KB | Two students handling a rocket against a stone wall | ? | |
| 21 | `purple-team-D4Eg11Ks.png` | Purple Team / Camp group photo at the space center | 1824×1368 PNG | 3.07 MB | The purple batch in a wider frame (chandeliers visible) | 2025 (also the thumbnail of the 2025 Flashback video) | Keep this one, not #16; heavy PNG |
| 22 | `data-analysis-BwyDjVNH.jpg` | Data Analysis / Learning scientific data collection | 1920×1279 | 629 KB | Close-up of students working on a worksheet | ? | Close faces |
| 23 | `instructor-session-B5AR3Y5s.jpg` | Instructor Session / Interactive learning sessions with experts | 1920×1280 | 256 KB | Group with an instructor outside a stone building, some in sun hats | ? | |
| 24 | `electronics-workshop-DmNAyOkU.jpg` | Electronics Workshop / Building circuits and components | 1920×1280 | 184 KB | Students bent over electronics at a table | ? | Dim indoor shot |
| 25 | `drone-batch-DAa_aNf1.jpg` | Drone Batch / Drone and RC plane building session | 1920×1280 | 507 KB | Group under trees with drones and RC planes laid out in front | ? | |
| 26 | `starman-team-DcQ83SGw.png` | Starman Team / Outdoor activities and field trips | 1280×853 PNG | 2.40 MB | Large group in white T-shirts on a lawn next to a gazebo; looks like an older camp, colour-filtered | ? (older) | Under 1600px; heavy PNG |
| 27 | `group-photo-vYg5hpgj.jpg` | Group Photo / Astro Space Camp batch photo | 1920×1280 | 385 KB | Red-shirt batch beside a stone stairway | **2023-04-23** (EXIF of archived `IMG_3183.CR2.jpg`, Canon EOS 1500D) | |
| 28 | `campers-seated-CltzefvT.jpg` | Students Seated / Bonding time at the amphitheater | 1920×1280 | 273 KB | Red-shirt students sitting on brick steps at dusk | 2023 (T-shirt) | |
| 29 | `night-observation-BfZKkmeA.jpg` | Night Observation / Evening telescope observation session | 1920×1280 | 439 KB | Telescopes on a field at night, with students | ? | Dark scene; faces mostly hard to recognise |
| 30 | `stargazing-group-DiZ0t5xr.jpg` | Stargazing Group / Group stargazing session | 1920×1279 | 599 KB | Group pointing at the sky between telescopes | ? | Good atmosphere |
| 31 | `red-team-CZj_lbmG.png` | Red Team / Young space explorers at the facility | 1280×720 PNG | 1.82 MB | The red batch again, in the same hall as #27 | 2023 (T-shirt) | **Near-duplicate of #27**; under 1600px |
| 32 | `night-sky-gazing-IxWyxexB.jpg` | Night Sky Gazing / Stargazing and night sky observation | 627×836 (portrait) | 76 KB | Flash-lit group pointing at the night sky | **2025-04-29** (EXIF) | Low-res; **GPS in EXIF** |
| 33 | `telescope-session-Bu4a9ldL.jpg` | Telescope Session / Learning to use professional telescopes | 1440×1920 (portrait) | 777 KB | Younger children at a white reflector telescope with a mentor, in daylight | ? | Children look younger than Grade 7 |
| 34 | `spacesuit-costumes-C0uEFMMx.jpg` | Spacesuit Costumes / Creative spacesuit costume activity | 1920×1279 | 729 KB | Students wearing newspaper spacesuits they made | ? | Fun, shareable shot |
| 35 | `hal-visit-DUwfH6ZY.png` | HAL Visit / Visit to HAL aerospace facility | 1024×768 PNG | 1.26 MB | Large seated group in front of a building with HAL signage | ? | Under 1600px; HAL logo visible |
| 36 | `white-team-BS0BzilC.png` | White Team / Welcome to Astro Space Camp | 1920×1279 PNG | 2.77 MB | White-shirt batch in the stone hall in front of "Astro Space Camp / Explore Space With Us" roll-up banners | ? | Heavy PNG |

**Grouped by what they show (live gallery numbers):**
- Rockets: 1, 2, 11, 13, 19, 20
- Aero (gliders, RC planes, drones): 8, 9, 10, 25
- Sky and telescopes: 4, 29, 30, 32, 33
- Workshops: 3, 5, 6, 15, 18, 22, 24, 34
- Outings: 14, 23, 35
- Batch photos: 7, 12, 16, 17, 21, 26, 27, 28, 31, 36

---

## 3. Other images

Base URL: `https://www.astrospacecamp.com`

| Use on the site | URL | Size | Bytes | What it is |
|---|---|---|---|---|
| **Hero** background (full screen, top) | `/assets/hero-space-DwNJkRg8.jpg` | 1024×1024 | 115 KB | Illustration of astronauts and a space station over Earth. Alt: "Space exploration with astronauts and Earth". **Looks AI-generated**, square, and blurry when stretched full-screen. It is not camp media. |
| Background of `#schedule` | `/assets/bg-galaxy-C2IZsF13.jpg` | 1920×1080 | 172 KB | Generic spiral-galaxy art (stock or AI; no EXIF; licence unknown) |
| Background of `#gallery` and the 404 page | `/assets/bg-nebula-BfZFV-IC.jpg` | 1920×1080 | 190 KB | Generic colourful nebula art (stock or AI) |
| Background of `#location` | `/assets/bg-earth-space-CbQkyO9J.jpg` | 1920×1080 | 120 KB | Generic image of Earth's limb from space (stock or AI) |
| Logo in nav and footer | `/assets/asc-logo-color-ls5kFful.svg` | vector, 3309×608 viewBox | 7.9 KB | Astro Space Camp wordmark in colour (#259AD6 blue, #FDC134 yellow) |
| Logo in the hero H1 (above "2027") and the Schedule heading | `/assets/asc-logo-CZByb7zU.svg` | vector, 3330×608 | 7.8 KB | All-white ASC wordmark |
| Organiser card and footer | `/assets/genex-logo-AqPjOf-T.svg` | vector, 850×516 | **224 KB** | Genex Space logo. It is pure vector but bloated (traced paths); run it through SVGO. |
| Organiser card and footer | `/assets/sserd-logo-outlined-BFPbnh-Z.svg` | vector, 992×663 | 26 KB | SSERD logo, outlined (#219AD6) |
| Favicon | `/favicon.svg` | — | 7.9 KB | Identical to `asc-logo-color` (same MD5). The wide wordmark can't be read at favicon size. |
| Favicon | `/favicon.ico` | 256×256 | 20 KB | **Lovable's default heart icon** |
| Unused | `/placeholder.svg` | 1200×1200 | 3 KB | Lovable placeholder |
| `og:image` / `twitter:image` | `https://lovable.dev/opengraph-image-p98pqg.png` | 1200×629 | — | **Lovable's promo card**, so shared links currently show Lovable branding |

There are **no** team or mentor headshots, partner logos beyond Genex and SSERD, certificates, brochure images, posters or dedicated venue photos on the live site. The Locations section is text only (no map embed), and the Testimonials carousel has 8 text quotes with `image:null`.

---

## 4. Videos

### 4a. Embedded on the live site

All four are in `#gallery` under the "Watch Our Videos" heading: one large player followed by a 3-column grid. Each is an iframe of `https://www.youtube.com/embed/<id>` with `loading="lazy"`. The titles below come from YouTube itself.

| Order | Video ID / URL | Title shown on the site | **Actual YouTube title** | Length | Published | Channel | What it is |
|---|---|---|---|---|---|---|---|
| 1 (large) | `pC_GM8peE50` (https://www.youtube.com/watch?v=pC_GM8peE50) | Astro Space Camp 2025 Highlights | Astro Space Camp 2025 \| Flashback \| Genex Space | 4:03 | 2025-11-09 | @GenexSpace | Highlights of the 2025 residential camp. Correctly labelled. The thumbnail is the purple 2025 batch photo. |
| 2 | `nI_0QxFYoSQ` | Astro Space Camp 2024 Highlights | **Astro Space Camp 2020 \| Teaser** | 0:29 | 2020-02-23 | @SSERD | **Mislabelled.** A 2020 promo teaser ("Join the fun"), not 2024 highlights. |
| 3 | `if2FrJJYAx8` | Rocket Building Workshop | **Astro Space Camp 2024 Is Here!** | 1:13 | 2024-01-05 | @SSERD | **Mislabelled.** A 2024 registration promo. The same video is on the Genex channel as `-uovj05pcrg`. |
| 4 | `si5jc1S4vd0` | Night Sky Observation | **Astro Space Camp \| SSERD** | 1:47 | 2021-04-23 | @SSERD | **Mislabelled.** A 2021 promo for the "6th year" online and residential camp, ending on an astrospacecamp.com card. |

### 4b. Related camp videos on the two channels behind those embeds

The live site does not link any channel. These are listed for selection only.

| Video ID | Title | Length | Published | Channel | Type |
|---|---|---|---|---|---|
| `-uovj05pcrg` | Astro Space Camp 2024 Is Here! | 1:13 | 2024-01-05 | GenexSpace | Promo. It was the embed on the 2024 site. The thumbnail shows a **FlexClip watermark**. |
| `MwJziwNKJ9I` | Day 1 at Astrospace Camp 2024: April Batch was an exhilarating blast-off!! | 0:39 | 2024-04-29 | GenexSpace | Short (vertical), daily recap |
| `cYBGs0_t0sc` | Day 2 … Driving into the world of aeronautics!! | 0:52 | 2024-04-29 | GenexSpace | Short |
| `OHwugM7SjoQ` | Day 3 … Exploring the skies with our RC plane… | 0:51 | 2024-04-30 | GenexSpace | Short |
| `Zt-wu6nVPVk` | Day 4 … Embarking on a journey to explore the cosmos!! | 0:49 | 2024-04-30 | GenexSpace | Short |
| `gDtpvmZZ1wc` | Day 5 … Five days of camp full of joy and enthusiasm ends | 0:53 | 2024-04-30 | GenexSpace | Short |
| `lfzzcOfyOrc` | "Every rocket tells a story. Not just of propulsion and altitude but of curiosity, persistence…" | 0:32 | 2026-12-06 | GenexSpace | Short (720×1280). Shows students in blue flight suits with an ASC/Genex end card. It is not on the live site, but `src/content/photos.gen.ts` in this repo already references it as a poster image. It is very new (0 views) and doesn't yet appear in the channel's Shorts tab. |
| `kOowdJw0KS0` | Astro Space Camp 2022 – Residential Camp Final Day | 1:23:53 | 2022-04-24 | SSERD | Livestream recording (long) |
| `tM3H4zdA-Cs` | BTS \| Behind The Screen \| Astro Space Camp 2021 \| Team | 9:39 | 2021-05-30 | SSERD | Behind-the-scenes look at the team |
| `6gZX2DTcjdM` | Chemical Rocketry \| SSERD \| Astro Space Camp 2019 \| Urban Valley Resort | 10:29 | 2019-05-23 | SSERD | Rocket launches (894 views) |
| `rm7gGXhnblQ` | Astro Space Camp 2.0 Trailer \| Philippines \| SSERD | 0:46 | 2019-05-20 | SSERD | Trailer for the international camp |
| `GVQnV4vDRe8` | Astro Space Camp | 2:43 | 2018-08-22 | SSERD | Highlights |
| `T-nDKpW2B38` | Life of Shadow \|\| Astro Space Camp \|\| Oakridge International School Bangalore | 5:57 | 2018-05-31 | SSERD | Activity / student project |
| `lO4Xfeg_Q-A` | Egg Drop Test – SSERD | 1:33 | 2018-04-27 | SSERD | Activity |
| `Ts86RoFP59M` | Astro Space Camp – Promo | 1:10 | 2018-04-16 | SSERD | Promo |
| `8wtGmBUCTug` | Freedom International School students Feedback on Astro Space Camp | 1:56 | 2018-01-12 | SSERD | **Testimonial** (3,296 views, the most of any camp video) |
| `qI7NfJaF3FE` | Winter Space Camp \|\| Oakridge International School \|\| Bangalore | 0:45 | 2017-12-06 | SSERD | Highlights |
| `hc9_MB9bw5I` | SSERD-Astro Space Camp | 1:33 | 2017-11-13 | SSERD | Highlights |
| `gySNpF8iRFY` | Feedback by Hydro rocketry Winning Team \|\| Astro Space Camp \|\| Basar | 0:34 | 2017-09-26 | SSERD | **Testimonial** |
| `x1F7xyY1z_Q` | The Winning Launch!! 75 metres \|\| Astro Space Camp \|\| Basar | 0:20 | 2017-09-26 | SSERD | Rocket launch |
| `5deTMTAd_Tc` | Astro Space Camp \|\| Newton Public School | 0:19 | 2017-09-10 | SSERD | Clip |
| `eRyxOx7Dbao` | Summer Space Camp-2017, Bangalore | 0:17 | 2017-05-11 | SSERD | Clip |
| `tS01jJrXe78` | Testimony by students | 1:28 | 2017-05-11 | SSERD | **Testimonial** |
| `tmNhflWIPTU` | SSERD – Space Camp Intro video | 1:51 | 2017-04-19 | SSERD | Intro |
| `tPX4IfdERUw` | SSERD Decadal Journey | 3:27 | 2026-11-18 | SSERD | Organisation history. It suits the live "A Decade of Space Exploration" section. |

**Embedded only on archived versions of the site:**
- `RehhwwviGFY`, "Bird's Eye View of Agastya International Foundation's Creative Campus" (4:59, 2018-09-20, third-party channel @AgastyaOrg). A venue flyover of the Kuppam campus, used on the 2024 `/residential` page.
- `TTx6uNivzkQ`, "2020 online Camp feedback", linked from the 2021 Reports page. It is **now unavailable** (YouTube returns LOGIN_REQUIRED, so it is private or removed).

Channel URLs: https://www.youtube.com/@GenexSpace and https://www.youtube.com/@SSERD. The 2019–2021 WordPress site linked facebook.com/sserd.org, instagram.com/sserd_org and youtube.com/c/sserd. The live site links none of these, and I did not crawl Instagram or Facebook.

---

## 5. Downloadables

- **Live site: none.** There are no PDFs or brochures. Registration goes through an external Zoho form, which the other agent is covering.
- **Archived only (not on the live server):**
  - 2017 Winter Camp report: https://web.archive.org/web/2021/https://astrospacecamp.com/wp-content/uploads/2021/03/WINTER-SPACE-CAMP.pdf
  - 2018 Summer Space Camp report: https://web.archive.org/web/2021/https://astrospacecamp.com/wp-content/uploads/2021/03/AstroSpaceCamp2018-Report.pdf
  - 2019 Summer Space Camp report: https://web.archive.org/web/2021/https://astrospacecamp.com/wp-content/uploads/2021/03/Astro-Space-Camp-2019-REPORT-compressed.pdf
  - The 2023–25 static site also served copies of these three reports under `/assets/report/`.
  - From the 2018 PHP site: `http://astrospacecamp.com/poster.pdf` and `/schedule.pdf` (Wayback only), plus `/secureupload/schedule/mysorecamp.png`.

---

## 6. Quality notes

**Resolution**
- **At least 1600px wide, so usable full-bleed (26 of 36):** 1, 2, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30, 34, 36.
- None of these goes above 1920px, so nothing is retina-quality at full bleed.
- 3000px or larger originals of some scenes exist in the archive: #13 is `IMG_4211.JPG` (3000×2000). #8 and #27 have archived originals, but those are only 1920×1080.
- **Portrait, with a 1920px long edge:** 5 (885×1920) and 33 (1440×1920). Fine for tall tiles, not for landscape hero use.
- **Thumbnail quality only, under 1000px:** 3, 4, 6, 16, 32 (627–836px, iPhone exports) and 35 (1024×768).
- **Mid resolution:** 26 (1280×853) and 31 (1280×720).
- **Hero:** `hero-space` is only 1024×1024 and gets stretched full-screen. Replace it.

**Duplicates**
- #16 duplicates #21. Keep #21.
- #12 duplicates #7. Keep #7.
- #31 is a near-duplicate of #27. Keep #27.
- The same 2024 promo is uploaded twice on YouTube (`if2FrJJYAx8` on SSERD, `-uovj05pcrg` on Genex).

**File format**
- Seven photos are PNG (#11, 12, 21, 26, 31, 35, 36), at 1.3–3.1 MB each. Re-encode them as AVIF, WebP or JPEG; the new site's `scripts/build-photos.mjs` pipeline already does this for `photos-original`.

**Watermarks**
- I saw none on the gallery photos at contact-sheet size. Recheck at full size before final use.
- Roll-up banners and signage appear in #16, #17, #21 and #36, and a HAL sign in #35. These are physical objects in the scene, not overlays.
- The `-uovj05pcrg` video thumbnail shows a FlexClip watermark.

**Metadata / privacy**
- #3, 4, 6, 16 and 32 carry full iPhone EXIF, **including GPS coordinates**. Strip all metadata on export.

**Identifiable minors (check consent)**
- Campers are Grades 7–12, so most are under 18.
- Group photos with recognisable faces: 2, 7, 8, 11, 12, 13, 16, 17, 19, 21, 25, 26, 27, 28, 31, 35, 36.
- Close-ups where individual students are the main subject: 3, 5, 6, 10, 18, 20, 22, 24, 34. **#33 shows children who look younger than Grade 7.**
- Many shots show lanyards or ID badges, and names may be readable at full resolution.
- Faces are hard to recognise in: 1 (distant), 29 and 30 (night), 4 (mostly mentors).
- In the archive, `Online Classes.jpg` is a Zoom screenshot showing a grid of student faces.

**Labelling and branding**
- 3 of the 4 video titles are wrong (section 4a).
- Some gallery captions are generic or wrong (#11, #12, #26).
- The Lovable OG image and favicon need replacing.
- The footer social icons are dead `#` links.

---

## 7. Suggested grouping for the new site

**Hero and full-bleed candidates** (real camp photos, landscape, 1920px or larger):
- #1 `rocket-launch-fire`: launch action
- #30 `stargazing-group` and #29 `night-observation`: night sky, which suits a space theme
- #13 `rockets-batch`: get the 3000px original `IMG_4211.JPG`
- #19 `rockets-group-amphitheater`
- #7 `yellow-batch-full`
- From the archive, all 3000px or larger:
  - `1000032806_…_07_01_2023, 19_59_55.jpg`: rocket smoke trail over a field
  - `ec741e23-….jpg` (6000×4000): night telescope session
  - `IMG_4838.JPG`: batch in front of a vintage aircraft

Don't use `hero-space` (AI-generated, 1024px).

**Gallery by camp year (where the evidence allows):**
- **2025 (purple, 29 Apr–3 May 2025):** 21, 17, 3, 4, 6, 32. Drop 16 as a duplicate. Pair with the video `pC_GM8peE50`.
- **2024 (yellow, April 2024):** 7, 8. Drop 12 as a duplicate. #13 is a possible addition. Pair with the Day 1–5 Shorts.
- **2023 (red, April 2023):** 27, 28, 15. Drop 31 as a duplicate.
- **Older or undated batches:** 26 (white T-shirts on a lawn, older), 36 (white T-shirts, ASC banner), 35 (HAL visit).
- **2017–2019, from the archive:** the `IMG_2019MMDD_*` files (3000×1688; Apr–May 2019, Bangalore camp), `IMG-20180426-WA0070.jpg` (2018), and the WordPress-era `gal-1…6.jpeg`.
- Because about two-thirds of the photos can't be dated, an **"activity" grouping** is more reliable than a year grouping, with year chips only where the year is known. The activity groups are the same as the per-activity list at the end of section 2.

**Highlight reel:**
- `pC_GM8peE50`, the 2025 Flashback (4:03): the main video.
- `lfzzcOfyOrc`, the new Short (0:32): vertical, good for mobile.
- The 2024 Day 1–5 Shorts: a vertical strip.
- `-uovj05pcrg`, the 2024 promo: only if the FlexClip watermark is acceptable.

**Testimonial videos:**
- Only old ones exist: `8wtGmBUCTug` (2018, 1:56), `tS01jJrXe78` (2017), `gySNpF8iRFY` (2017).
- There are **no recent testimonial videos and no testimonial photos.** This is a content gap to fill with new material from the camp team.

**Rockets / launches:** #1, 11, 13, 19, 20, plus the videos `6gZX2DTcjdM` (Chemical Rocketry 2019) and `x1F7xyY1z_Q` (75 m winning launch).

**Venue / location:** `RehhwwviGFY`, the Agastya Kuppam campus flyover. It belongs to Agastya, so embed it rather than re-host it, and get permission.

**Brand assets:** `asc-logo-color.svg`, `asc-logo.svg` (white), `sserd-logo-outlined.svg`, and `genex-logo.svg` (optimise it first). The repo already has `public/brand/asc-logo.svg`.

**Retire:**
- `hero-space`, `purple-batch`, `yellow-team`, and `red-team` (a near-duplicate).
- The three generic `bg-*` backgrounds, unless their licence can be confirmed.
- The Lovable favicon and OG card.

---

## Appendix A. Media from earlier versions of the site (Wayback Machine only)

None of these files are on the live server any more; every one returns 404. The URL pattern is
`https://web.archive.org/web/2025/https://astrospacecamp.com/<path>`, or use `.../web/2025id_/...` for the raw file. Treat these as identification aids and get the originals from the team's drives where possible.

### A1. Camp photos from the 2023–2025 static site (`/assets/img/students/`)

These were used as homepage section backgrounds and in the "From Our Previous Camps" grid on `/residential`. They are mostly 3000px wide.

| File | Size | What it shows / notes |
|---|---|---|
| `1000032806_56aa5c1151fb7bc756457d590bb27305-07_01_2023,%2019_59_55.jpg` | 3000×2000 | Rocket launch smoke trail over a field (2024 homepage background). **Hero candidate.** |
| `1000032944_b9c1f3a5abf8a4b263835daa0daf1be6-07_01_2023,%2022_51_02.jpg` | 3000×2000 | Night telescope session (homepage background) |
| `ec741e23-fee0-4830-b059-d34ed531099a.jpg` | **6000×4000** | Night telescope session with students |
| `IMG_4211.JPG` | 3000×2000 | **Same shot as live #13** (2024 homepage hero) |
| `IMG_4838.JPG` | 3000×2000 | Group in front of a vintage aircraft (2024 `/residential` hero) |
| `IMG_4948.JPG` | 3000×2000 | `/residential` section background (didn't render in my check) |
| `IMG_7626.JPG` | 1920×1080 | **Same shot as live #8**. EXIF 2024-04-20, Canon EOS 1500D |
| `IMG_3183.CR2.jpg` | 1920×1080 | **Same shot as live #27**. EXIF 2023-04-23 |
| `IMG_1215.jpg` (1920×1280), `IMG_1216.jpg` (3000×2000) | — | Group raising rockets in a field. Near-duplicates of each other; probably the same scene as live #11. |
| `IMG_0452.jpg`, `IMG_0457.jpg` | 3000×2000 | Students holding specimens or a globe in a classroom (the 2024 JSS card background) |
| `IMG_0705.JPG`, `IMG_0803.JPG`, `IMG_0965.JPG` | 3000×2000 | Outdoor class; egg-drop parachute; group with an "Astro Space Camp" banner. Also appear in the 2021 WordPress gallery at 1500px. |
| `IMG_3942.JPG`, `IMG_4025.jpg`, `IMG_5791.JPG`, `IMG_6091.JPG` | 3000×2000 | Paper-craft build; glider launch in the amphitheatre; (didn't render); girls at a telescope |
| `DSC_0042.JPG` | 3000×1995 | Students around a rocket launcher |
| `DSC_8766.JPG` | 3000×1996 | Guest speaker lecturing ("Inspiring Guest Speakers") |
| `IMG_20190402_162012286_HDR.jpg`, `IMG_20190420_122734774.jpg`, `IMG_20190503_181352913.jpg`, `IMG_20190523_104918241_HDR.jpg` | 3000×1688 | 2019 camp, dated by filename: cheering group; laptop demo; field activity; 3D printer |
| `IMG_20190530_102148.jpg` | 2667×2000 | 2019 outdoor lawn activity |
| `61817072_966604056843559_5564358491084161024_n.jpg` | 2933×2000 | Girls' group outdoors (a Facebook export) |
| `IMG_0419.jpg` | 1920×1280 | Student at a laptop running astronomy software |
| `IMG-20180426-WA0070.jpg` | 960×1280 | 2018 rover track on the floor (WhatsApp image) |
| `14.jpg` | 640×640 | Children with a telescope |
| `DSC_3371_JPG.jpg` | 631×495 | Two presenters in suits holding a NASA book ("About the Team") |
| `Online%20Classes.jpg` | 1365×572 (actually a PNG) | Zoom grid screenshot from an online class. **Shows minors' faces.** |

**Other files from the same era, mostly small:**
- `/assets/img/speakers/`: guest headshots at 200–300px; `Jah.jpg` is 831×795.
- `/assets/img/news/1–6.png` and `/assets/img/review/10–11.png`: 300×300 tiles.
- `/assets/img/asc/cover/1–3.png`: 600×600.
- `/assets/img/TOP%2010%20SUMMER%20CAMPS%20IN%20INDIA.webp`: an award badge.
- `/assets/img/asc/bg/constellations-g090e0c576_1920.webp`: a Pixabay-style background.

### A2. 2019–2021 WordPress site (`/wp-content/uploads/`)

- **The `/gallery/` page** (captured 2021-12) had 27 images with no alt text and no captions. Largest files:
  - `gal-1/3/4/5/6.jpeg`: 1040×585
  - `IMG_0614/0642/0705/0718/0751/0774/0803/0965.jpg`: 1500×1000, 2019 camp
  - `61764900_…_n-2048x1228.jpg` and `61817072_…_n-2048x1396.jpg`
  - `WhatsApp-Image-2019-11-08…`: 1040px
  - `WhatsApp-Image-2019-11-11…`: 1280px
  - `Kanpur.jpg`: 960×720
  - `IMG_20190530_102148.jpg`: 1333px
  - `11.jpg`, `13.jpg`, `3/4/5.jpg`: small
- **Speaker headshots** at `/wp-content/uploads/2020/02/`, all 250×250: priya, pillai, jagannath, najim, janet, margerita, guruprasad, subramani, nagraj, plus one file named `db795c24-…`. More in `elementor/thumbs/`, including Gabe-Gabrielle-NASA, allyson-reneau, R-Umamaheshwaran and Jah. All are low-res, and the speakers may be out of date.
- **Banners and icons:**
  - `Call-to-action_img.jpeg`: 1600×303
  - `events.jpg`: 1280×558
  - `IMG_0256.jpg`: 667×1000
  - stock images `earth-1756274_1920.jpg`, `rocket-launch-67643_1920.jpg` and `view-from-spaceship-porthole-earth-spacecraft-scaled.jpg`
  - flat icon PNGs (astronaut, satellite, telescope, orbit and similar)
  - old logos (`logo-scaled-1-2048x398.png`, `sserd_logo_blue.png`, `spaceshaala_new_single.svg`)
- **Report PDFs:** see section 5.

### A3. 2017–18 PHP site

- `/ascimgs/small/img%20(N).jpg`: a small-thumbnail gallery; only a few captures exist.
- `/img/logo.png`, `/img/sserd.svg`, `/tt.jpg` (826×716), `/poster.pdf`, `/schedule.pdf`.

---

## Appendix B. What I checked

- **Live site:**
  - `/robots.txt`: allows all
  - `/sitemap.xml` and `/sitemap_index.xml`: 404
  - `/wp-json/`: returns the SPA HTML, not WordPress
  - `/brochure.pdf`, `/manifest.json`, `/previous.html`, `/residential.html` and other old paths: 404
- **Bundle:** I parsed every `/assets/*` reference in the JS bundle and checked it against the rendered DOM in a browser (48 `<img>` elements and 4 iframes). There are no CSS `url()` images. The routes are `/` and `*` (404) only.
- **Image data:** dimensions were read from file headers, byte sizes from full GETs, and EXIF from the first 200 KB of each file.
- **Local copies:** I compared the live files against `F:\reactapps\GenexSpace\asc_2027\photos-original\` by MD5: 34 identical, 6 not present locally (4 backgrounds plus 2 duplicates).
- **YouTube:** metadata came from the public watch pages (title, `lengthSeconds`, `publishDate`, channel) and from channel searches for "astro space camp" on @GenexSpace and @SSERD.
- **Wayback:** I used the CDX index for `astrospacecamp.com/*` (780 captured URLs) and read archived HTML for `/`, `/residential`, `/previous.html`, `/gallery/` and `/previous-camps-reports/`.
- **Archive gaps:** the Wayback Machine rate-limited part of the run, so some archived EXIF dates could not be read.
