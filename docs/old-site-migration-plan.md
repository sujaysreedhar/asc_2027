# Old site to new site: what is missing and how to add it

Compared on 7 Dec 2026:

- **Old:** https://www.astrospacecamp.com as it is live today (a Lovable-built React single page), plus earlier versions of the domain in the Wayback Machine (2017 to 2025).
- **New:** this repo's working tree, **including the uncommitted work from the "Astro Space Camp details" session**:
  - camp photos wired in, plus `npm run photos` (`scripts/build-photos.mjs`)
  - a click-to-play film
  - the `/day-camp/` page
  - the venue moved to Genex Space, Bengaluru
  - fees of ₹48,000 / ₹50,000
  - contact changed to +91 91870 99707
  - a Zoho register link

Full audit reports (raw, long) are in `docs/old-site-audit/`:

- `live-site-structure.md`: old site pages and copy
- `live-site-media.md`: old site photos, videos, Wayback media
- `local-site.md`: new site inventory (written before the other session's changes landed)

## Progress (7 Dec 2026)

Done, without needing Phase 0 answers:

- **M1, M3:** the wall grew to 24 old-site photos, then became the gallery (highlights plus a grid with "Show more"), which also takes the 2026 camp photos. `telescope-session` moved to the Day Camp page; `sun-observation` is out until a sharper original turns up.
- **M2:** full-size photo viewer (`src/ui/viewer.ts`) with keyboard, swipe, Esc and focus return. Without JS each photo links to its full-size file.
- **M5:** `videos[]`: the 2025 Flashback and the Short side by side in Crew, and SSERD Decadal Journey in `#ascent`, with YouTube's own titles, dates and lengths.
- **C6 (logos only):** both organiser logos are in the footer. The blurbs still wait for Phase 0.
- **C1 (styling only):** `.quotes` / `.quote__who` CSS is in, checked with sample text. The quotes themselves wait for consent.
- **S2:** Organization, Event, FAQPage (confirmed answers only) and VideoObject structured data, in one `@graph`.
- **P3:** a real `404.html` (noindex, links home, to Register and the Day Camp page). Cloudflare Pages, Netlify and Vercel serve it for unknown paths.

Still blocked on Phase 0: C1 quotes, C2–C5, C7–C10, M4, M6, M7, P1, P2, P4, S1 (needs the host), S3.

---

## 1. What the old site has

One page, nine sections, in this order:

1. Hero ("2027 Coming Soon", 10th anniversary badge)
2. "A Decade of Space Exploration": 4 stats and 2 organiser cards
3. 2026 Schedule: 7 day cards
4. Activities: 8 icon cards
5. Gallery: 36 photos in two auto-scrolling rows, **with a lightbox**. "Watch Our Videos": 4 YouTube embeds.
6. Testimonials: **8 student quotes**
7. Location: Agastya, Kuppam, text only
8. Register and pricing: 2026 fees, facilities, take-aways
9. FAQ: **10 questions**

The footer has Quick links, Camp details, **info@genex.space**, +91 91870 99707, and dead Instagram/Twitter/YouTube/Privacy/Terms links.

Registration is a popup with a 2026 Zoho form. The form asks for consent to an **eligibility interview**, which the page itself never mentions.

Almost everything on it is 2026 and out of date. Three of the four video titles are wrong. The share image and favicon are Lovable's defaults.

Earlier versions of the domain (WordPress 2019 to 2021, static 2023 to 2025) had pages the current site dropped:

- partners, scholarships, past camp reports (2017, 2018, 2019 PDFs)
- speakers (with headshots)
- other programmes: online camp, Junior Space Scientist, international camp
- a "Top 10 summer camps in India" badge

None of those URLs work today.

---

## 2. Already covered by the new site (no action)

| Old site | New site |
|---|---|
| Hero, dates, grades | Live-sky hero, both 2027 batches, Grades 7–12 |
| Schedule | 9-day mission log with Advanced/Basic tracks (2027 programme) |
| Activities | 4 subjects with activity chips, plus Learn → Build → Launch |
| Location | Venue section with street address (Genex Space, HSR Layout) |
| Pricing (Early bird / Regular) | Per-track price tables, per-batch early-bird deadline, "Limited seats" |
| Register button | Register CTAs everywhere, linked to Zoho (see the warning in Phase 4) |
| Floating WhatsApp button | Mobile dock: Register and WhatsApp |
| Gallery (36 photos) | 3 Learn → Build → Launch photos plus a 12-photo crew wall, from the same 34 originals |
| 4 videos | 1 click-to-play film (YouTube Short `lfzzcOfyOrc`) in the Crew section |
| Organiser names | Genex Space × SSERD in the footer (text only) |
| SEO | Already ahead: 2027 title and description, Event structured data, real share image, sitemap |

---

## 3. Gaps

### Content

| # | Item | Old site | New site now | Action |
|---|---|---|---|---|
| C1 | **Testimonials** | 8 student quotes, with names | `testimonials: []`, so a "Share your story" invite shows instead | Port the 8 quotes verbatim (copy the exact text from the live page). Add a year or batch where known. Add the missing `.quotes` / `.quote__who` CSS: the markup exists but has no styling. |
| C2 | **FAQ answers** | Answers for the staff ratio (1:8), phones, parent visits, medical, refunds, packing, prior knowledge, diet, age group, how to register | 7 of 11 items say "To be confirmed" | Port the venue-independent answers once the team confirms they still hold for 2027 (list in Phase 1). **Do not port the Kuppam-specific ones**: gender-segregated Agastya hostel, "hospitals within 3 km". |
| C3 | **New FAQ questions** | Prior knowledge? Parent visits? Diet? Age groups? How to register? | Not asked | Add 4–5 questions. |
| C4 | **Eligibility interview** | The Zoho form says an interview follows registration | Not mentioned | If it still applies in 2027, say so in the "How do I register?" FAQ and next to the batch CTA. |
| C5 | **Stats** | 10 years · 5000+ students · 20+ partner organisations · 500+ rockets | 11 years · 2000+ students · 50+ camps · 20+ scholarships | **The two sets conflict** (5000+ vs 2000+ students). The team picks one sourced set. |
| C6 | **Organiser blurbs and logos** | A card each: Genex Space (ed-tech company), SSERD (global non-profit), with logos | Text wordmarks; `organizers[].logo: null` even though `public/brand/genex-space.svg` and `sserd.svg` now exist | Wire both logos into the footer. Run the 224 KB Genex SVG through SVGO first. Add a one-line blurb for each. |
| C7 | **Email** | info@genex.space | `contact.email: null`, and render.ts never outputs it | Set the email and render it in the footer and the contact FAQ. Decide between info@genex.space (old site) and the SSERD address held back in NOTES §3. |
| C8 | **Social links** | Dead `#` icons | Facebook only | Add YouTube (@GenexSpace, @SSERD) and Instagram (the old WordPress site used `sserd_org`), once the team confirms the handles. |
| C9 | **Take-aways detail** | T-shirt, badges, bag, gift coupons, snacks, transport during camp; travel to Bengaluru not included | "Goodies", "Genex Space Store vouchers" | Name the items in the inclusions list if they are the same for 2027. |
| C10 | **Scholarships** | A `/scholarships/` page (2019 to 2021) | "20+ scholarships" stat, no details | If still offered: add an FAQ with who qualifies and how to apply. If not: drop the stat. |

### Media

| # | Item | Old site | New site now | Action |
|---|---|---|---|---|
| M1 | **Gallery size** | 36 photos (34 distinct) | 15 of the 34 used | Grow the wall to 24, a multiple of 12 as the config comment asks. Add from the unused photos: `stargazing-group`, `rockets-batch`, `rockets-group-amphitheater`, `rocket-team-field`, `drone-batch`, `purple-team`, `group-photo`, `campers-seated`, `diy-workshop`, `outdoor-learning`, `laptop-session`, `fun-group`. |
| M2 | **Lightbox** | Click a photo to see it full size with its caption | None | Add a `<dialog>` lightbox in `ui/basics.ts`, so it also works with reduced motion. Behaviour: arrow keys, Esc, focus returns to the tile, caption shown. Each tile is an `<a href="/photos/<name>-1600.webp">`, so without JS the link opens the full image. |
| M3 | **Photo swaps** | n/a | `telescope-session` shows children who look younger than Grade 7. `sun-observation` is only 627 px wide. | Move `telescope-session` to the Day Camp page and use `stargazing-group` on the wall instead. Replace `sun-observation` when a sharper original turns up. Leave out low-res and duplicate shots: `art-workshop`, `planet-models`, `night-sky-gazing`, `red-team`. |
| M4 | **Higher-res originals** | The 2023–25 site served 3000 px originals; one is 6000 px | Max 1920 px | Ask the team for originals from their drive, not Wayback copies: `IMG_4211.JPG` (= `rockets-batch`), the rocket smoke-trail shot, the 6000 px night telescope shot, and the batch in front of a vintage aircraft. These are the best hero and full-bleed candidates. |
| M5 | **More videos** | 4 embeds (3 mislabelled) | 1 vertical Short | Turn `video` into `videos[]`, each with `aspect: 'landscape' \| 'vertical'`. Lead with the 2025 Flashback (`pC_GM8peE50`, 4:03, landscape). Keep the Short. Put SSERD Decadal Journey (`tPX4IfdERUw`, 3:27) next to the decade stats in `#ascent`. Optionally add a strip of the 2024 Day 1–5 Shorts. Use the real YouTube titles. render.ts hard-codes a `/shorts/` watch URL, so branch on `aspect`. Self-host each poster through `npm run photos`, like the current film does. |
| M6 | **Testimonial video** | None on the live site; old SSERD uploads exist | None | Optional: `8wtGmBUCTug` (2018 school feedback, 1:56) beside the quotes. It is old, so a fresh 2025/26 clip would be better. Ask the team. |
| M7 | **Consent and privacy** | Not addressed | `public/photos/README.txt` doesn't mention consent | Most photos show identifiable minors. Get written confirmation that the families' photo consent covers website use, and note it in the README. GPS has been checked and is resolved: the four iPhone originals in `photos-original/` have an empty GPS block (no latitude or longitude), the fifth file (`purple-batch`) was never copied, and served copies are stripped by `build-photos.mjs` anyway. |

### Pages and structure

| # | Item | Old site | New site now | Action |
|---|---|---|---|---|
| P1 | **Privacy policy** | Dead link | None | Needed. The Zoho form collects child and parent personal data, the newsletter will collect emails, and YouTube loads on play. Add `/privacy/` using the Day Camp page pattern (`vite.config.ts` input, page markers, `renderXHead/Body`). The text comes from the team; do not invent it. |
| P2 | **Terms and refund page** | Dead "Terms" link; refund tiers only in the FAQ | None | Add `/terms/` with refunds, cancellation by the organiser, photo consent and conduct. Link it from the footer and the refund FAQ. |
| P3 | **404** | Soft 404: every path returns HTTP 200 | None | Add a real `404.html` in the site's style, with links home and to Register. |
| P4 | **Past camps / our story** (optional) | Dropped by the current site; earlier sites had past reports, partners and speakers | Crew section only | A timeline section or `/story/` page, 2017 → 2026, showing each year's venue and batch colour with one photo or video. Re-host the 2017/2018/2019 report PDFs (get the originals from the team). Add speakers and partners only with current permission, and the "Top 10" mention only with a source. |

### SEO and launch

| # | Item | Action |
|---|---|---|
| S1 | **Redirects for old URLs** | Old links are still out there. Add 301s, for example in `public/_redirects` on Cloudflare Pages or Netlify (the host is not decided yet). Map them as follows. Also keep the `?nosky` link working. |
| S2 | **Structured data** | Add `FAQPage` (from `faq`, confirmed items only), `Organization` (both organisers, logos, socials) and `VideoObject` (each film), alongside the existing Event data. |
| S3 | **Registration form** | `links.register` points at a Zoho form named **"Testing"**. Replace it with the real 2027 form, per batch if needed (`batches[].registerUrl`). Fix the form's "Gaurdian" typo while there. |

URL mapping for S1:

| Old URLs | Redirect to |
|---|---|
| `/residential`, `/residential.html`, `/bangalore` | `/#batches` |
| `/previous.html`, `/gallery/`, `gallery.php` | `/#crew` |
| `/register-now/*`, `/schedule.php*` | `/#batches` |
| `/scholarships/` | `/#faq` |
| `/about-us/`, `/our-partners/`, `/previous-camps-reports/`, `reports.php` | `/story/` if P4 is built, else `/` |
| `/jss`, `/junior-space-scientist-program/`, `/astrospacecamp-kids/`, `/astrospacecamp-junior/` | `/day-camp/` |
| `/astrospacecamp-senior/` | `/` |
| `/onlinecamp/`, `/virtualcamp`, `/international` | `/` |

---

## 4. Do not carry across

- The 2026 schedule and activities that are not in the 2027 programme: space colonisation, careers workshop, talent night, Bengaluru museum trip, mission patch design. Add any of them back only if the team says they are in 2027.
- Kuppam-specific answers: the Agastya hostel and the hospital distance. The Agastya campus flyover video.
- The AI-looking hero image, the three generic `bg-*` backgrounds (licence unknown), and the Lovable favicon and share card.
- The wrong video titles, the vegan / pure-veg contradiction, and near-duplicate photos (`yellow-team`, `purple-batch`, `red-team`).
- The 2020 teaser (`nI_0QxFYoSQ`) and the 2024 promo (`-uovj05pcrg`, which carries a FlexClip watermark).

---

## 5. The plan

### Phase 0: answers needed from the camp team (blocks the rest)

1. Which stats are right: old set or new set (C5)?
2. Contact email: info@genex.space, or the SSERD address (C7)?
3. Do these 2026 policies hold for 2027?
   - staff ratio 1:8
   - daily WhatsApp updates and set call times
   - no parent visits
   - refund tiers (>30 days full minus fees, 15–30 days 50%, <15 days transferable only)
   - vegetarian with allergies accommodated
   - no prior knowledge needed
   - eligibility interview
4. Consent:
   - May we publish the 8 testimonials with full names, or should they be shortened to first name + initial?
   - Does photo consent cover the website?
5. Social handles to show (C8). Are scholarships still offered (C10)?
6. The real 2027 Zoho form URL(s) (S3). Hosting choice: Cloudflare Pages, Netlify or Vercel (decides how S1 and P3 are built).
7. Is the past camps / story page wanted (P4)? If yes, send the report PDFs and higher-res photo originals (M4).
8. Already open from the other session: where students stay in Bengaluru, and pickup. The safety and medical FAQ answers depend on this.

### Phase 1: content port (mostly `camp.config.ts`, small render/CSS changes)

- C1 testimonials, plus `.quotes` CSS and a reveal in `sections.ts`
- C2/C3 FAQ answers and new questions, marked `confirmed: true` only once the team has signed off
- C4 interview line, C5 stats, C6 logos and blurbs, C7 email (render it), C8 socials, C9 inclusions, C10 scholarships
- S2 FAQPage and Organization structured data
- Check: `npm run typecheck`, `npm run build`, open the page with JS off and with reduced motion, run Lighthouse a11y

### Phase 2: media

- M1 grow the wall to 24, M3 photo swaps, M7 `.gitignore` plus consent note
- M2 lightbox (`render.ts` tile links, `basics.ts` dialog, CSS)
- M5/M6 `videos[]` with landscape/vertical support, posters via `npm run photos`, VideoObject structured data
- M4 drop in higher-res originals as the team sends them (re-run `npm run photos`)
- Check: no layout shift (every tile has width and height), nothing from YouTube loads before play, the lightbox works by keyboard and without JS

### Phase 3: pages

- P1 `/privacy/`, P2 `/terms/`, P3 `404.html`, then P4 `/story/` if wanted
- Each new page follows the Day Camp pattern: `vite.config.ts` input, page markers, render functions, a sitemap entry and footer links

### Phase 4: launch

- S1 redirects (after the host is chosen), S3 the real registration form
- Re-run `npm run release`, then refresh the stale `docs/screenshots`

### Sequencing

Every phase touches the same files the "Astro Space Camp details" session is editing right now: `camp.config.ts`, `render.ts`, `main.css`, `basics.ts`, `vite.config.ts`. That work is uncommitted. **Start Phase 1 only after that session commits**, or hand this plan to that session, so two writers never edit the same files at once.
