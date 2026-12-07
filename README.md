# Astro Space Camp 2027 website

The official site for Astro Space Camp 2027 (Genex Space × SSERD). The hero renders **the real night sky above the venue (Genex Space, Bengaluru) at 21:00 IST on night one** of the selected batch. Star positions come from the HYG catalogue, and Moon and planet positions are computed for the actual dates in the config.

- Static site: Vite + TypeScript, three.js (`three/webgpu` + TSL, automatic WebGL 2 fallback), GSAP, Lenis
- Works without JavaScript, with reduced motion, and without WebGL (it shows a still image of the same sky)
- Everything editable lives in **one file**: `src/content/camp.config.ts`
- Two pages: the camp site (`/`) and the Day Camp page for Grades 3–6 (`/day-camp/`)

See also: [`research.md`](research.md) (research and design brief), [`motion-script.md`](motion-script.md) (choreography), [`NOTES.md`](NOTES.md) (**read before launch**: placeholders, assumptions, test results).

---

## Quick start

Requires **Node 22** (Vite 8 needs ≥ 20.19).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173.

```bash
npm run build
```

`npm run build` typechecks and builds to `dist/`. Preview the production build with `npm run preview`.

## Editing content (no coding needed)

Open **`src/content/camp.config.ts`**. Every value is commented. Common edits:

| To change… | Edit in `camp.config.ts` | Notes |
|---|---|---|
| Batch dates | `batches[].start`, `batches[].end` (`'YYYY-MM-DD'`) | The hero sky, itinerary dates, moonrise times, batch cards and search-engine data all update. **Re-render posters** (below). |
| "Tentative" badge | `batches[].tentative: false` | Removes the badge everywhere and from the schema.org data |
| Fees | Per track: `tracks[].earlyBird.amount`, `tracks[].regular.amount` (numbers, e.g. `48000`) | When both tracks cost the same, each batch card shows one table. While every amount is `null`, the site shows "TBD / Fees announcing soon" and publishes no price to search engines. Shown as ₹48,000. |
| Early-bird deadline | Per batch: `batches[].earlyBirdUntil` (`'YYYY-MM-DD'`) | After the date, visitors' browsers strike the early-bird price through; rebuild to drop it from the HTML |
| "Limited seats" badge | `batches[].limitedSeats` | |
| Schedule link | `batches[].scheduleUrl` | While `null`, the card links to the itinerary on this page. Only link a document anyone can open |
| Venue, accommodation, pickup | `venue` (`accommodation`, `pickup`: `null` shows "To be confirmed") | Changing `latitude`/`longitude` moves the sky: **re-render posters** (below) |
| Register link | `links.register` (or per batch: `batches[].registerUrl`) | While `null`, Register opens WhatsApp with a pre-filled message |
| Pay link | `links.pay` | Adds a "Pay now" button to each batch card |
| WhatsApp / phone | `contact.whatsapp` (digits only, with 91), `contact.whatsappDisplay`, `contact.phone` (for tap-to-call) | |
| Stats | `stats` | e.g. `{ value: 2500, suffix: '+', label: 'students', note: '…' }` |
| FAQ | `faq` | Set `confirmed: true` to remove the "To be confirmed" tag |
| Day themes & tracks | `itinerary`, `tracks` | Nine entries in order. `theme` is the shared headline; fill `advanced`/`basic` only on days the two tracks split, or leave both `null` for a shared day |
| Hero subline | `heroSubline` | The one line under the headline saying what the camp teaches |
| Subjects (aircraft, rockets, satellites, astronomy) | `disciplines`, `acrossSubjects` | Title, altitude label, one-liner, description, and `activities` chips (only list real activities) |
| Testimonials | `testimonials` | Real quotes only; while empty, an invitation to share stories is shown |
| Newsletter | `links.newsletterEndpoint` | Any endpoint that accepts a POST with an `email` field |
| Logos | `brand.ascLogo` (+ `brand.ascLogoSize`), `organizers[].logo` | The ASC logo is `public/brand/asc-logo.svg`. Put organiser logos in `public/brand/` (see the README there) |
| Photos | `photos.learn/build/launch`, `photos.wall[]` | Put the full-size file in `photos-original/`, run `npm run photos`, then list it by file name without the extension (e.g. `'rocket-assembly'`) with an `alt` and `caption`. The build fails on a name it can't find |
| Film | `video` (`youtubeId`, `title`, `caption`, `poster`) | Click-to-play: nothing loads from YouTube until someone presses play. `null` hides it |
| Day Camp page | `dayCamp` | `status` is the "Details to be announced soon" line |
| Live 3D sky on phones | `sky.liveOnMobile` | `false` serves the still image of the same sky to phones (see NOTES.md §5) |

After editing, run `npm run build` (or just save if `npm run dev` is running; the dev server restarts itself).

### When you change dates: re-render the sky posters

The still images of the sky (used for no-WebGL, reduced motion, JS off, slow phones) and the social-share image are rendered from the live sky. After changing dates or `skyViewAzimuth`:

```bash
npm run release
```

`npm run release` builds, renders `public/posters/*` and `public/og.jpg` with headless Chromium, then rebuilds. The first time, install the browser:

```bash
npx playwright install chromium
```

## Deploying

`dist/` is a plain static site. `public/_headers` sets long-lived caching for hashed assets on Cloudflare Pages and Netlify.

- **Cloudflare Pages:** Framework preset *None*. Build command `npm run build`. Output directory `dist`. Environment variable `NODE_VERSION=22`.
- **Netlify:** Build command `npm run build`. Publish directory `dist`. Set `NODE_VERSION=22`.
- **Vercel:** Import the repo. Vite is detected automatically (build `npm run build`, output `dist`). Choose Node 22 in project settings.

Before going live, update `site.url` in the config if the domain isn't `https://www.astrospacecamp.com` (it is used for the canonical URL, Open Graph and the sitemap), and check every item in **NOTES.md §1**.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Serve `dist/` on :4173 |
| `npm run release` | Build → render posters/OG image → build again |
| `npm run photos` | `photos-original/` → `public/photos/*-800.webp, *-1600.webp` (EXIF stripped) and `src/content/photos.gen.ts` |
| `npm run sky:verify` | Checks the sky maths against astronomy-engine; fails if any star is off by > 3′ (currently ≤ 24.5″) |
| `npm run sky:data` | Rebuilds `public/sky/*` from the star catalogues (downloads HYG v3.7 if missing). Only needed if the catalogues change. |
| `npm run fonts` | Re-subsets the fonts (needs `pip install fonttools brotli`) |
| `npm run posters` | Renders posters only (needs a fresh `dist/`) |

## Test switches (append to the URL)

- `?nosky`: skip the live sky (poster only), the no-WebGL experience
- `?webgl`: force three.js's WebGL 2 backend even where WebGPU exists
- `?poster=batch-2`: sky only, used by the poster renderer; add `&og` for the share card

## How it's built

```
src/
  content/camp.config.ts   ← all editable content
  content/render.ts        ← turns the config into static HTML at build time (JS-off readable), both pages
  content/photos.gen.ts    ← photo sizes, generated by npm run photos
  content/ephemeris.ts     ← Moon/planets/moonrise per batch, computed at build time
  sky/astro.ts             ← sidereal time, precession, horizon transform (verified)
  sky/scene.ts             ← the WebGL sky (TSL shaders), lazy-loaded after first paint
  sky/boot.ts              ← device tiering + fallback to the poster
  motion/*                 ← Lenis + ScrollTrigger choreography, countdown, hero
  ui/basics.ts             ← menu, FAQ, dock, newsletter, clock (works in every mode)
day-camp/index.html        ← shell for /day-camp/ (filled by render.ts)
photos-original/           ← full-size camp photos (archive, not served)
scripts/                   ← sky data, photos, font subsetting, posters, screenshots, maths check
docs/screenshots/          ← delivery screenshots (desktop, mobile, fallbacks)
```

- **The sky is one rotation.** Stars are stored once in J2000 coordinates. Each frame applies a single matrix: precession → local sidereal time → horizon. Sidereal drift runs at 60× (one sky-minute per second), and the HUD clock shows the time you are looking at.
- **Build-time astronomy.** `vite.config.ts` reads the config, computes ephemerides with astronomy-engine and renders all page HTML. Browsers never download astronomy-engine.

## Credits
Stars: HYG database (CC BY-SA, astronexus). Constellation lines and Milky Way: d3-celestial (BSD-3, Olaf Frohn). Ephemeris: Astronomy Engine (MIT). Fonts: Anek Latin (Ek Type) and Inter, SIL OFL.

The full notices, including the MIT licences for three.js and Lenis, are in [`public/credits.txt`](public/credits.txt), which the site serves at `/credits.txt`. No page links to it. Keep it current: see section 7 of [NOTES.md](NOTES.md).
