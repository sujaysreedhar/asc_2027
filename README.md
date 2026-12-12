# Astro Space Camp 2027 website

The official site for Astro Space Camp 2027 (Genex Space × SSERD). The copy leads with space tech (rockets, satellites, aircraft) and Bengaluru's space industry. Behind it, the hero background is a live 3D view of Earth at night from orbit: India's city lights, dawn breaking on the limb, and a launch arc rising from the venue (Genex Space, Bengaluru) into orbit. Each batch flies its own launch, and scrolling climbs away from Earth. It is stylised, not a map.

- Static site: Vite + TypeScript, three.js (`three/webgpu` + TSL, automatic WebGL 2 fallback), GSAP, Lenis
- Works without JavaScript, with reduced motion, and without WebGL (it shows a still image of the same view)
- Everything editable lives in **one file**: `src/content/camp.config.ts`
- Three pages: the camp site (`/`), the Day Camp page for Grades 3–6 (`/day-camp/`) and a not-found page (`404.html`)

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
| Batch dates | `batches[].start`, `batches[].end` (`'YYYY-MM-DD'`) | The hero readout, itinerary dates, batch cards and search-engine data all update. |
| "Tentative" badge | `batches[].tentative: false` | Removes the badge everywhere and from the schema.org data |
| Fees | Per track: `tracks[].earlyBird.amount`, `tracks[].regular.amount` (numbers, e.g. `48000`) | When both tracks cost the same, each batch card shows one table. While every amount is `null`, the site shows "TBD / Fees announcing soon" and publishes no price to search engines. Shown as ₹48,000. |
| Early-bird deadline | Per batch: `batches[].earlyBirdUntil` (`'YYYY-MM-DD'`) | After the date, visitors' browsers strike the early-bird price through; rebuild to drop it from the HTML |
| "Limited seats" badge | `batches[].limitedSeats` | |
| Schedule link | `batches[].scheduleUrl` | While `null`, the card links to the itinerary on this page. Only link a document anyone can open |
| Venue and accommodation | `venue` (`accommodation`: `null` shows "To be confirmed") | Changing `latitude`/`longitude` moves the hero's launch site: **re-render posters** (below) |
| Register link | `links.register` (or per batch: `batches[].registerUrl`) | While `null`, Register opens WhatsApp with a pre-filled message |
| Pay link | `links.pay` | Adds a "Pay now" button to each batch card |
| WhatsApp / phone | `contact.whatsapp` (digits only, with 91), `contact.whatsappDisplay`, `contact.phone` (for tap-to-call) | |
| Stats | `stats` | e.g. `{ value: 2500, suffix: '+', label: 'students', note: '…' }` |
| FAQ | `faq` | Set `confirmed: true` to remove the "To be confirmed" tag. Only confirmed answers go into the FAQ data for search engines |
| Day themes & tracks | `itinerary`, `tracks` | Nine entries in order. `theme` is the shared headline; fill `advanced`/`basic` only on days the two tracks split, or leave both `null` for a shared day |
| Hero subline | `heroSubline` | The one line under the headline saying what the camp teaches |
| Subjects (aircraft, rockets, satellites, astronomy) | `disciplines`, `acrossSubjects` | Title, altitude label, one-liner, description, and `activities` chips (only list real activities) |
| Testimonials | `testimonials` | Real quotes only; while empty, an invitation to share stories is shown |
| Newsletter | `links.newsletterEndpoint` | Any endpoint that accepts a POST with an `email` field |
| Logos | `brand.ascLogo` (+ `brand.ascLogoSize`), `organizers[].logo` (+ `organizers[].logoSize`) | The ASC logo is `public/brand/asc-logo.svg`. Organiser logos are in `public/brand/` (see the README there); the footer shows them 56 px tall, and they are the organisers' logos in the search-engine data |
| Photos | `photos.learn/build/launch`, `photos.wall[]` | Put the file in `photos-original/`, run `npm run photos`, then list its name without the extension and write descriptive `alt` text. The first three wall entries are gallery highlights. Stage photos also have a `caption`. |
| Films | `videos[]` (`youtubeId`, `title`, `caption`, `by`, `poster`, `aspect`, `section`, `uploadDate`, `duration`) | Click-to-play: nothing loads from YouTube until someone presses play. `aspect: 'vertical'` for Shorts. `section: 'crew'` films sit side by side above the gallery, `'ascent'` under the track record. Save the video's thumbnail in `photos-original/` as the `poster` and run `npm run photos` |
| Day Camp page | `dayCamp` | `status` is the "Details to be announced soon" line; `photo` is shown under it |
| Hero launches | `batches[].launchHeading`, `batches[].orbitKm` | The heading each batch's launch arc leaves the venue on, and its orbit's height. **Re-render posters** (below). |
| Hero view height | `sky.viewAltitudeKm` | How high above Earth the hero's view starts. **Re-render posters** (below). |
| Live 3D view on phones | `sky.liveOnMobile` | `false` serves the still image of the same view to phones (see NOTES.md §5) |

After editing, run `npm run build` (or just save if `npm run dev` is running; the dev server restarts itself).

### When you change the hero: re-render the posters

The still images of the hero (used for no-WebGL, reduced motion, JS off, slow phones) and the social-share image are rendered from the live view. After changing the venue's coordinates, `launchHeading`, `orbitKm`, `viewAltitudeKm` or the headline:

```bash
npm run release
```

`npm run release` builds, renders `public/posters/*` and `public/og.jpg` with headless Chromium, then rebuilds. The first time, install the browser:

```bash
npx playwright install chromium
```

## Deploying

`dist/` is a plain static site. `public/_headers` sets caching and security headers and `public/_redirects` two permanent redirects (Cloudflare and Netlify read both). `dist/404.html` is the not-found page: Cloudflare, Netlify and Vercel all serve it, with a 404 status, for any path that doesn't exist. On another host, point its error page at `/404.html`. The build also writes `dist/llms.txt` from the config.

- **Cloudflare Workers (current host):** Workers Builds, build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` points it at `dist` and sets `not_found_handling` to `404-page`.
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

- `?nosky`: skip the live 3D view (poster only), the no-WebGL experience
- `?webgl`: force three.js's WebGL 2 backend even where WebGPU exists
- `?poster=batch-2`: the 3D view only, used by the poster renderer; add `&og` for the share card

## How it's built

```
src/
  content/camp.config.ts   ← all editable content
  content/render.ts        ← turns the config into static HTML at build time (JS-off readable), all three pages
  content/photos.gen.ts    ← photo sizes, generated by npm run photos
  sky/scene.ts             ← the hero's Earth-from-orbit view (TSL shaders), lazy-loaded after first paint
  sky/telemetry.ts         ← the hero readout's altitude and orbital speed
  sky/astro.ts             ← star-catalogue coordinates (and the verified sky maths kept from the 2026 hero)
  sky/boot.ts              ← device tiering + fallback to the poster
  motion/*                 ← Lenis + ScrollTrigger choreography, countdown, hero
  ui/basics.ts             ← menu, FAQ, gallery, films, dock, newsletter, clock (works in every mode)
  ui/viewer.ts             ← full-size photo viewer (also loaded on its own by the Day Camp page)
day-camp/index.html        ← shell for /day-camp/ (filled by render.ts)
404.html                   ← shell for the not-found page (filled by render.ts)
photos-original/           ← full-size camp photos (archive, not served)
scripts/                   ← star data, photos, font subsetting, posters, screenshots, maths check
docs/screenshots/          ← delivery screenshots (desktop, mobile, fallbacks)
```

- **Earth from orbit, no textures.** Earth, its atmosphere, the grid, the city lights, the launch arcs and the orbits are all procedural (TSL shaders and point sprites); the only data file is the star catalogue. City lights sit at real city coordinates, and towns are scattered inside a rough outline of South Asia's coast so the subcontinent's shape shows. Nothing else is downloaded.
- **Scroll is an ascent.** The view climbs from `sky.viewAltitudeKm` to 12,000 km through the stats and the four subjects, and the readout shows the altitude and the orbital speed there.
- **Build-time HTML.** `vite.config.ts` reads the config and renders all page HTML.

## Credits
Stars: HYG database (CC BY-SA, astronexus). Fonts: Anek Latin (Ek Type) and Inter, SIL OFL.

The full notices, including the MIT licences for three.js and Lenis, are in [`public/credits.txt`](public/credits.txt), which the site serves at `/credits.txt`. No page links to it. Keep it current: see section 7 of [NOTES.md](NOTES.md).
