/**
 * BUILD-TIME static renderer: turns camp.config.ts into the page's HTML, so every
 * word is readable with JavaScript disabled and is the reduced-motion base. Used by
 * the Vite plugin in vite.config.ts.
 */
import type { Camp, Photo } from './camp.config.ts'
import { photoSizes, PHOTO_WIDTHS } from './photos.gen.ts'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) throw new Error(`render: bad date "${iso}". Use YYYY-MM-DD in camp.config.ts`)
  return { y, m, d, wd: WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] }
}
export function formatRange(start: string, end: string): string {
  const a = parts(start), b = parts(end)
  if (a.y !== b.y) return `${a.d} ${MONTHS[a.m - 1]} ${a.y} – ${b.d} ${MONTHS[b.m - 1]} ${b.y}`
  if (a.m !== b.m) return `${a.d} ${MONTHS[a.m - 1]} – ${b.d} ${MONTHS[b.m - 1]} ${b.y}`
  return `${a.d} – ${b.d} ${MONTHS[b.m - 1]} ${b.y}`
}
const longDate = (iso: string) => {
  const p = parts(iso)
  return `${p.d} ${MONTHS_LONG[p.m - 1]} ${p.y}`
}
const shortDate = (iso: string) => {
  const p = parts(iso)
  return `${p.wd} ${p.d} ${MONTHS[p.m - 1]}`
}
const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export function whatsappHref(camp: Camp, message: string): string {
  return `https://wa.me/${camp.contact.whatsapp}?text=${encodeURIComponent(message)}`
}
/** "Register" once a real form exists; "Register interest" while the button still opens WhatsApp. */
const registerVerb = (camp: Camp) => (camp.links.register || camp.batches.every((b) => b.registerUrl) ? 'Register' : 'Register interest')
const venueLine = (camp: Camp) => `${camp.venue.name}, ${camp.venue.town}`
const tbc = (value: string | null) => (value ? esc(value) : '<span class="tbc-inline">To be confirmed</span>')
const mapsHref = (camp: Camp) => {
  const v = camp.venue
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.street}, ${v.area}, ${v.town} ${v.postalCode}`)}`
}
export function registerHref(camp: Camp, batchId?: string): { href: string; external: boolean } {
  const batch = camp.batches.find((b) => b.id === batchId)
  const url = batch?.registerUrl ?? camp.links.register
  if (url) return { href: url, external: true }
  const label = batch ? ` (${batch.label}, ${formatRange(batch.start, batch.end)})` : ''
  return { href: whatsappHref(camp, `Hi! I'd like to register interest for ${camp.name}${label}.`), external: true }
}

const tentativeBadge = (on: boolean) =>
  on ? `<span class="badge badge--tentative" title="Dates to be confirmed">Tentative<span class="sr-only">, dates to be confirmed</span></span>` : ''

const ext = (external: boolean) => (external ? ' target="_blank" rel="noopener"' : '')

const icon = {
  whatsapp: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>`,
  arrow: `<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M5 12h13M13 6l6 6-6 6"/></svg>`,
  play: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>`,
}

/** src/srcset/size for a photo processed by scripts/build-photos.mjs. Fails the build on an unknown name. */
function photoSource(name: string): { src: string; srcset: string; width: number; height: number } {
  const size = photoSizes[name]
  if (!size) throw new Error(`render: photo "${name}" not found. Put it in photos-original/ and run npm run photos (names are file names without the extension).`)
  const variants = PHOTO_WIDTHS.map((target) => {
    const w = Math.min(target, size.width)
    return { url: `/photos/${name}-${target}.webp`, w }
  }).filter((v, i, all) => all.findIndex((x) => x.w === v.w) === i) // small originals: both files are the same size
  return { src: variants[variants.length - 1].url, srcset: variants.map((v) => `${v.url} ${v.w}w`).join(', '), ...size }
}

function photoImage(s: ReturnType<typeof photoSource>, alt: string, sizes: string, position?: Photo['position']): string {
  const crop = position ? ` style="object-position:${position[0]}% ${position[1]}%"` : ''
  return `<img src="${s.src}" srcset="${s.srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${s.width}" height="${s.height}" loading="lazy" decoding="async"${crop}>`
}

/**
 * `zoom` names a group of photos the viewer in ui/basics.ts steps through. The image is then a link to
 * the largest file, so without JS a click still opens the photo full size.
 */
function photo(p: Photo, slot: string, extraClass = '', sizes = '(min-width: 800px) 40vw, 100vw', zoom = ''): string {
  const caption = p.caption ? `<figcaption>${esc(p.caption)}${p.src ? '' : ' <span class="photo__pending">(camp photo to be added)</span>'}</figcaption>` : ''
  if (p.src) {
    const s = photoSource(p.src)
    const img = photoImage(s, p.alt, sizes, p.position)
    const media = zoom ? `<a class="photo__zoom" href="${s.src}" data-zoom="${esc(zoom)}">${img}<span class="sr-only"> (open full size)</span></a>` : img
    return `<figure class="photo ${extraClass}">${media}${caption}</figure>`
  }
  // Labelled slot: honest placeholder until real camp photos are supplied (see NOTES.md).
  return `<figure class="photo photo--slot ${extraClass}" data-slot="${esc(slot)}">
    <div class="photo__frame" aria-hidden="true"><span class="photo__cross"></span><span class="photo__tag">Photo slot · ${esc(slot)}</span></div>
    ${caption}
  </figure>`
}

function logoImg(camp: Camp, cls: string, alt: string, extra = ''): string {
  const { width, height } = camp.brand.ascLogoSize
  return `<img class="${cls}" src="${esc(camp.brand.ascLogo ?? '')}" alt="${esc(alt)}" width="${width}" height="${height}"${extra}>`
}

function brandMark(camp: Camp): string {
  return camp.brand.ascLogo
    ? `${logoImg(camp, 'brand__logo', camp.shortName)}<span class="brand__year"> ${camp.year}</span>`
    : `<span class="brand__mark" aria-hidden="true"></span><span class="brand__word">Astro Space Camp <span class="brand__year">${camp.year}</span></span>`
}

function orgMarks(camp: Camp): string {
  return camp.organizers
    .map((o) =>
      o.logo
        ? `<a class="org" href="${esc(o.url)}"${ext(true)}><img class="org__logo" src="${esc(o.logo)}" alt="${esc('fullName' in o ? o.fullName : o.name)}" width="${o.logoSize.width}" height="${o.logoSize.height}" loading="lazy" decoding="async"><span class="org__role">${esc(o.role)}</span></a>`
        : `<a class="org org--text" href="${esc(o.url)}"${ext(true)}><span class="org__name">${esc(o.name)}</span><span class="org__role">${esc(o.role)}</span></a>`,
    )
    .join('<span class="org__x" aria-hidden="true">×</span>')
}

// ───────────────────────────────── Sections ─────────────────────────────────

function header(camp: Camp): string {
  const reg = registerHref(camp)
  return `<header class="site-header" data-header>
  <a class="brand" href="#top">${brandMark(camp)}<span class="sr-only">, back to top</span></a>
  <nav class="site-nav" id="site-nav" aria-label="Sections">
    <ul>
      <li><a class="link" href="#subjects">Subjects</a></li>
      <li><a class="link" href="#lbl">Method</a></li>
      <li><a class="link" href="#mission-log">Itinerary</a></li>
      <li><a class="link" href="#ground-station">Venue</a></li>
      ${camp.photos.wall.length ? '<li><a class="link" href="#gallery">Gallery</a></li>' : ''}
      <li><a class="link" href="#batches">Batches &amp; fees</a></li>
      <li><a class="link" href="#faq">FAQ</a></li>
      <li><a class="link" href="${esc(camp.dayCamp.path)}">${esc(camp.dayCamp.label)} <span class="site-nav__note">Gr ${camp.dayCamp.grades.from}–${camp.dayCamp.grades.to}</span></a></li>
    </ul>
  </nav>
  <div class="site-header__actions">
    <a class="btn btn--ignite btn--sm" href="${esc(reg.href)}"${ext(reg.external)} data-magnetic data-register>Register<span class="hide-sm">${registerVerb(camp) === 'Register' ? ' now' : ' interest'}</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-toggle hidden>
      <span class="menu-toggle__bars" aria-hidden="true"></span><span class="menu-toggle__label">Menu</span>
    </button>
  </div>
</header>`
}

function preloader(camp: Camp): string {
  const g = camp.grades
  return `<div class="preloader" data-preloader aria-hidden="true">
  <div class="preloader__inner">
    ${camp.brand.ascLogo ? logoImg(camp, 'preloader__logo', '') : ''}
    <p class="preloader__hud">${camp.brand.ascLogo ? camp.year : esc(camp.name)} · Grades ${g.from}–${g.to} · ${esc(camp.venue.town)}</p>
    <p class="preloader__count"><span class="preloader__t">T</span><span class="preloader__minus">−</span><span class="preloader__num" data-count>10</span></p>
    <div class="preloader__bar"><span data-progress></span></div>
    <p class="preloader__status" data-status>Running pre-flight checks</p>
  </div>
  <div class="preloader__ignition" data-ignition></div>
</div>`
}

function hero(camp: Camp): string {
  const g = camp.grades
  const batchToggle = camp.batches
    .map(
      (b, i) => `<input class="batch-toggle__input" type="radio" name="batch" id="pick-${b.id}" value="${b.id}"${i === 0 ? ' checked' : ''}>
      <label class="batch-toggle__option" for="pick-${b.id}">
        <span class="batch-toggle__name">${esc(b.label)}</span>
        <span class="batch-toggle__dates">${formatRange(b.start, b.end)}</span>
        ${tentativeBadge(b.tentative)}
      </label>`,
    )
    .join('\n')
  const reg = registerHref(camp)
  const readouts = camp.batches
    .map((b) => {
      const p = parts(b.start)
      return `<span data-batch="${b.id}">${p.d} ${MONTHS[p.m - 1].toUpperCase()} ${p.y} · ${camp.sky.nightOneTime} ${camp.sky.timezoneLabel}</span>`
    })
    .join('')
  return `<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero__sky" data-sky aria-hidden="true">
    ${camp.batches
      .map(
        (b, i) => `<picture class="hero__poster" data-poster="${b.id}">
      <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcset="/posters/sky-${b.id}-portrait.avif">
      <source media="(max-aspect-ratio: 4/5)" type="image/jpeg" srcset="/posters/sky-${b.id}-portrait.jpg">
      <source type="image/avif" srcset="/posters/sky-${b.id}-800.avif 800w, /posters/sky-${b.id}-1600.avif 1600w" sizes="100vw">
      <img src="/posters/sky-${b.id}-1600.jpg" srcset="/posters/sky-${b.id}-800.jpg 800w, /posters/sky-${b.id}-1600.jpg 1600w" sizes="100vw" alt="" width="1600" height="1000"${i === 0 ? ' fetchpriority="high"' : ''} decoding="async">
    </picture>`,
      )
      .join('\n')}
    <div class="hero__labels" data-sky-labels></div>
  </div>
  <div class="hero__scrim" aria-hidden="true"></div>
  <div class="hero__content">
    <h1 class="hero__heading" id="hero-title">
      <span class="eyebrow" data-hero-meta>${esc(camp.name)} <span class="eyebrow__sep">·</span> ${esc(camp.venue.town)} <span class="eyebrow__sep">·</span> ${camp.edition}th year</span>
      <span class="hero__title" data-hero-title>${esc(camp.heroTitle)}</span>
    </h1>
    <p class="hero__sub" data-hero-meta>${esc(camp.heroSubline)}</p>
    <ul class="hero__facts" data-hero-meta>
      <li><strong>Grades ${g.from}–${g.to}</strong></li>
      <li>${camp.format.days} days · ${camp.format.nights} nights, residential</li>
      <li>${esc(venueLine(camp))}</li>
      ${camp.batches.some((b) => b.limitedSeats) ? '<li>Limited seats</li>' : ''}
    </ul>
    <fieldset class="batch-toggle" data-hero-meta>
      <legend class="batch-toggle__legend">Pick your batch</legend>
      <div class="batch-toggle__track">${batchToggle}</div>
    </fieldset>
    <div class="hero__ctas" data-hero-meta>
      <a class="btn btn--ignite" href="${esc(reg.href)}"${ext(reg.external)} data-magnetic data-register>${registerVerb(camp)} ${icon.arrow}</a>
      <a class="btn btn--ghost" href="${esc(whatsappHref(camp, `Hi! I have a question about ${camp.name}.`))}"${ext(true)}>${icon.whatsapp} Ask on WhatsApp</a>
    </div>
  </div>
  <p class="hero__readout" data-hero-readout aria-hidden="true">
    <span class="hero__readout-live" data-sky-clock>${readouts}</span>
    <span class="hero__coords">${Math.abs(camp.venue.latitude).toFixed(2)}° N ${camp.venue.longitude.toFixed(2)}° E · ${esc(camp.venue.town)}</span>
  </p>
</section>`
}

function ascent(camp: Camp): string {
  const items = camp.stats
    .map(
      (s, i) => `<li class="stat" data-reveal style="--i:${i}">
        <span class="stat__alt" aria-hidden="true">Log ${String(i + 1).padStart(2, '0')}</span>
        <span class="stat__value"><span data-count-to="${s.value}">${s.value.toLocaleString('en-IN')}</span>${esc(s.suffix)}</span>
        <span class="stat__label">${esc(s.label)}</span>
        <span class="stat__note">${esc(s.note)}</span>
      </li>`,
    )
    .join('')
  return `<section class="ascent" id="ascent" aria-labelledby="ascent-title">
  <div class="ascent__inner">
    <p class="kicker" data-reveal>Ascent</p>
    <h2 class="h2" id="ascent-title" data-split>Space camp for school students, every year since ${camp.since}.</h2>
    <p class="lede" data-reveal>Rockets, satellites, aircraft and space science, taught hands-on. Organised by ${esc(camp.organizers[0].name)} × ${esc(camp.organizers[1].name)}: an ${esc(camp.organizers[0].role)} and an ${esc(camp.organizers[1].role)}.</p>
    <ul class="stats" aria-label="Track record">${items}</ul>
    ${films(camp, 'ascent')}
  </div>
</section>`
}

/** Line icons (drawn in with DrawSVG as the section arrives). */
const subjectIcon: Record<string, string> = {
  aircraft: `<path d="M24 4.5c1.5 0 2.4 1.5 2.4 3.8v9.4l14.6 7.9v3.6l-14.6-4.4v8.6l4 3v3.1l-6.4-1.9-6.4 1.9v-3.1l4-3v-8.6L7 31.2v-3.6l14.6-7.9V8.3c0-2.3.9-3.8 2.4-3.8Z"/>`,
  rockets: `<path d="M24 4c5 4.2 7.6 10.2 7.6 17.6V32l-2.8 3.6h-9.6L16.4 32V21.6C16.4 14.2 19 8.2 24 4Z"/><circle cx="24" cy="17" r="3.2"/><path d="M16.4 26.5 11 33v6.5l5.4-3.2M31.6 26.5 37 33v6.5l-5.4-3.2M21 39.5l3 5 3-5"/>`,
  satellites: `<path d="M18 18h12v13H18zM2.5 19h12v11h-12zM33.5 19h12v11h-12zM14.5 24.5H18M30 24.5h3.5M8.5 19v11M39.5 19v11M2.5 24.5h12M33.5 24.5h12M24 18v-6M18 8.5a8 8 0 0 0 12 0M21 31l-2 6h10l-2-6"/>`,
  astronomy: `<path d="M7 31.5 32.5 17l3.3 5.8L10.3 37.3zM21.5 30.5l-5.5 13M24.5 29l5.5 14.5M38.5 5.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z"/>`,
}

function subjects(camp: Camp): string {
  const cards = camp.disciplines
    .map(
      (d, i) => `<li class="subject subject--${d.key}" style="--i:${i}">
        <div class="subject__media">${photoImage(photoSource(d.photo.src), d.photo.alt, '(min-width: 72em) min(23vw, 321px), (min-width: 40em) 45vw, 91vw')}</div>
        <div class="subject__content">
          <p class="subject__alt"><span class="subject__alt-value">${esc(d.altitude)}</span> <span class="subject__alt-note">${esc(d.altitudeNote)}</span></p>
          <div class="subject__heading">
            <h3 class="subject__title">${esc(d.title)}</h3>
            <svg class="subject__icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${subjectIcon[d.key] ?? ''}</svg>
          </div>
          <p class="subject__line">${esc(d.line)}</p>
          <p class="subject__body">${esc(d.body)}</p>
          ${d.activities.length ? `<ul class="subject__acts" aria-label="${esc(d.title)} activities">${d.activities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
        </div>
      </li>`,
    )
    .join('')
  return `<section class="subjects" id="subjects" aria-labelledby="subjects-title">
  <div class="subjects__head">
    <p class="kicker" data-reveal>What they’ll learn</p>
    <h2 class="h2" id="subjects-title" data-split>From the runway to orbit.</h2>
    <p class="lede" data-reveal>An aerospace camp: four subjects, in order of altitude, each taught the same way: learn it, build it, launch it.</p>
  </div>
  <ol class="subjects__ladder" data-subjects>${cards}</ol>
  <p class="subjects__across" data-reveal><span>Across all four</span> ${camp.acrossSubjects.map((a) => esc(a)).join(' · ')}</p>
</section>`
}

function lbl(camp: Camp): string {
  const stages = camp.lbl
    .map(
      (s, i) => `<article class="stage stage--${s.key}" data-stage="${i}">
      <div class="stage__media">${photo(camp.photos[s.key as 'learn' | 'build' | 'launch'], s.title + ' stage', 'stage__photo')}</div>
      <div class="stage__copy">
        <p class="stage__index" aria-hidden="true">Stage ${i + 1} / ${camp.lbl.length}</p>
        <h3 class="stage__title">${esc(s.title)}</h3>
        <p class="stage__line">${esc(s.line)}</p>
        <p class="stage__body">${esc(s.body)}</p>
      </div>
    </article>`,
    )
    .join('')
  return `<section class="lbl" id="lbl" aria-labelledby="lbl-title">
  <div class="lbl__head">
    <p class="kicker" data-reveal>The method</p>
    <h2 class="h2" id="lbl-title" data-split>Learn <span aria-hidden="true">→</span><span class="sr-only">, then</span> Build <span aria-hidden="true">→</span><span class="sr-only">, then</span> Launch.</h2>
    <p class="lede" data-reveal>Every activity at camp runs in three stages, like a rocket.</p>
  </div>
  <div class="lbl__pin" data-lbl-pin>
    <ol class="lbl__rail" aria-hidden="true">${camp.lbl.map((s) => `<li>${esc(s.title)}</li>`).join('')}</ol>
    <div class="lbl__stages">${stages}</div>
  </div>
</section>`
}

/** A day card's lower half: the shared theme, plus the per-track split on the days the tracks differ. */
function dayTheme(camp: Camp, day: Camp['itinerary'][number]): string {
  const split = camp.tracks
    .map((t) => {
      const activity = day[t.id as 'advanced' | 'basic']
      return activity
        ? `<li><span class="day__track">${esc(t.label)}</span> ${esc(activity)}</li>`
        : ''
    })
    .join('')
  return `<div class="day__theme">
        <p class="day__theme-title">${esc(day.theme)}</p>
        ${split ? `<ul class="day__split" aria-label="What each track does on this day">${split}</ul>` : ''}
      </div>`
}

function missionLog(camp: Camp): string {
  const days = camp.format.days
  const cards: string[] = []
  for (let d = 0; d < days; d++) {
    const day = camp.itinerary[d]
    const perBatch = camp.batches
      .map((b) => {
        const date = new Date(Date.parse(`${b.start}T12:00:00Z`) + d * 86_400_000).toISOString().slice(0, 10)
        return `<p class="day__date" data-batch="${b.id}"><time datetime="${date}">${shortDate(date)}</time></p>`
      })
      .join('')
    cards.push(`<li class="day" style="--d:${d}">
      <p class="day__num">Day ${String(d + 1).padStart(2, '0')}</p>
      ${perBatch}
      ${day ? dayTheme(camp, day) : '<p class="day__theme"><span class="tbc">Theme to be announced</span></p>'}
    </li>`)
  }
  const highlights = camp.highlights.map((h) => `<li>${esc(h)}</li>`).join('')
  return `<section class="log" id="mission-log" aria-labelledby="log-title">
  <div class="log__head">
    <p class="kicker" data-reveal>Mission log</p>
    <h2 class="h2" id="log-title" data-split>Nine days, eight nights, one mission.</h2>
    <p class="lede" data-reveal>Nine days, two tracks running side by side (${camp.tracks.map((t) => `<b>${esc(t.label)}</b>`).join(' and ')}), splitting only on the four build days.
      <span class="log__showing">Showing ${camp.batches.map((b) => `<span data-batch="${b.id}">${esc(b.label)}</span>`).join('')}. <a class="link" href="#top" data-batch-switch>Switch batch</a>.</span></p>
    <ul class="highlights" aria-label="Camp highlights">${highlights}</ul>
    <dl class="tracks" aria-label="The two tracks">${camp.tracks
      .map((t) => `<div class="tracks__item"><dt>${esc(t.label)}</dt><dd>${esc(t.line)}</dd></div>`)
      .join('')}</dl>
  </div>
  <div class="log__viewport" data-log-viewport tabindex="0" role="region" aria-label="Nine-day itinerary, scrolls sideways">
    <svg class="log__orbit" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path data-orbit d="M0 100 C 250 10, 750 10, 1000 100"/></svg>
    <ol class="log__track" data-log-track>${cards.join('')}</ol>
  </div>
</section>`
}

function groundStation(camp: Camp): string {
  const v = camp.venue
  return `<section class="ground" id="ground-station" aria-labelledby="ground-title">
  <div class="ground__head">
    <p class="kicker" data-reveal>Ground station</p>
    <h2 class="h2" id="ground-title" data-split>Mission control is in ${esc(v.town)}.</h2>
    <p class="lede" data-reveal>${esc(v.town)}${v.townAlt ? ` (${esc(v.townAlt)})` : ''} is the centre of India’s space and aerospace industry. The camp is held in the middle of it, at ${esc(v.name)} in ${esc(v.area)}. It is residential: ${v.accommodation ? `students stay at ${esc(v.accommodation)}` : 'where students stay is being confirmed and will be announced here'}.</p>
  </div>
  <div class="ground__grid">
    <div class="ground__map" data-reveal>
      <svg viewBox="0 0 520 360" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Where the camp is</title>
        <desc id="map-desc">Schematic, not to scale: ${esc(v.airport.name)} (${esc(v.airport.code)}) is north of the city. ${esc(v.name)} is in ${esc(v.area)}, in south-east ${esc(v.town)}.</desc>
        <defs><pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" class="map__grid"/></pattern></defs>
        <rect width="520" height="360" fill="url(#grid)"/>
        <ellipse class="map__city" cx="250" cy="215" rx="150" ry="96"/>
        <text class="map__note" x="210" y="214" text-anchor="middle">${esc(v.town)}</text>
        <path class="map__route" d="M190 66 C 200 130, 236 170, 290 214 S 380 262, 392 270"/>
        <g class="map__node"><circle cx="190" cy="66" r="7"/><text x="214" y="58">${esc(v.airport.code)} airport</text><text class="map__sub" x="214" y="76">Kempegowda International</text></g>
        <g class="map__node map__node--camp"><circle cx="392" cy="270" r="11"/><circle class="map__pulse" cx="392" cy="270" r="11"/><text x="392" y="306" text-anchor="middle">${esc(v.name)}</text><text class="map__sub" x="392" y="324" text-anchor="middle">${esc(v.area)}</text></g>
        <g class="map__compass" transform="translate(470 54)"><path d="M0 -18 L5 0 L0 18 L-5 0Z"/><text y="-24" text-anchor="middle">N</text></g>
      </svg>
      <p class="ground__mapnote">Schematic map, not to scale. <a class="link" href="${esc(mapsHref(camp))}"${ext(true)}>Open in Google Maps</a></p>
    </div>
    <dl class="facts">
      <div class="fact" data-reveal><dt>Venue</dt><dd>${esc(v.name)}, ${esc(v.street)}, ${esc(v.area)}, ${esc(v.town)}, ${esc(v.state)} ${esc(v.postalCode)}.</dd></div>
      <div class="fact" data-reveal><dt>Getting there</dt><dd>Nearest airport: ${esc(v.airport.name)} (${esc(v.airport.code)}). Pickup and drop: ${tbc(v.pickup)}.</dd></div>
      <div class="fact" data-reveal><dt>Stay &amp; food</dt><dd>Residential camp, all ${camp.format.nights} nights. Accommodation: ${tbc(v.accommodation)}. All meals are vegetarian and included.</dd></div>
      <div class="fact" data-reveal><dt>Safety</dt><dd>Safety is taught first in every activity (the Learn stage). Supervision ratio, medical support and phone policy: <a class="link" href="#faq">see FAQ</a>.</dd></div>
      <div class="fact" data-reveal><dt>What’s included</dt><dd><ul class="ticks">${camp.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></dd></div>
    </dl>
  </div>
</section>`
}

type Video = Camp['videos'][number]

/** 'PT4M3S' → '4:03'. Fails the build on a duration that isn't ISO 8601. */
function clock(iso: string): string {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso)
  if (!m) throw new Error(`render: video duration "${iso}" is not ISO 8601 (e.g. PT4M3S)`)
  const [h, min, sec] = [m[1], m[2], m[3]].map((x) => Number(x ?? 0))
  return `${h ? `${h}:${String(min).padStart(2, '0')}` : min}:${String(sec).padStart(2, '0')}`
}

const aspectRatio = (v: Video) => (v.aspect === 'vertical' ? 9 / 16 : 16 / 9)
const watchUrl = (v: Video) =>
  v.aspect === 'vertical'
    ? `https://www.youtube.com/shorts/${encodeURIComponent(v.youtubeId)}`
    : `https://www.youtube.com/watch?v=${encodeURIComponent(v.youtubeId)}`

/**
 * A film as a click-to-play still: a link to YouTube with a self-hosted poster, so nothing loads from
 * YouTube until someone presses play (privacy, and no third-party weight on the page). With JS, the
 * link swaps itself for a youtube-nocookie player in place; without JS, it opens the video on YouTube.
 */
function film(v: Video, sizes: string): string {
  const poster = photoSource(v.poster)
  const watch = watchUrl(v)
  const length = clock(v.duration)
  return `<figure class="film film--${v.aspect}" style="--ar:${aspectRatio(v).toFixed(4)}" data-reveal>
    <div class="film__frame">
      <a class="film__play" href="${esc(watch)}"${ext(true)} data-yt="${esc(v.youtubeId)}" data-yt-title="${esc(v.title)}">
        <img src="${poster.src}" srcset="${poster.srcset}" sizes="${sizes}" alt="" width="${poster.width}" height="${poster.height}" loading="lazy" decoding="async">
        <span class="film__button">${icon.play}<span class="sr-only">Play the film: ${esc(v.title)} (YouTube, ${length})</span></span>
        <span class="film__length" aria-hidden="true">${length}</span>
      </a>
    </div>
    <figcaption class="film__copy">
      <p class="film__kicker">Film <span aria-hidden="true">·</span> ${esc(v.by)}</p>
      <p class="film__title">${esc(v.title)}</p>
      <p class="film__caption">${esc(v.caption)}</p>
      <a class="link" href="${esc(watch)}"${ext(true)}>Watch on YouTube</a>
    </figcaption>
  </figure>`
}

/**
 * The films for one section. In the Crew row (from 64em) each film's width is proportional to its
 * aspect ratio, so a Short and a landscape video stand the same height side by side.
 */
function films(camp: Camp, section: Video['section']): string {
  const list = camp.videos.filter((v) => v.section === section)
  if (!list.length) return ''
  const total = list.reduce((sum, v) => sum + aspectRatio(v), 0)
  const sizes = (v: Video) =>
    section === 'ascent'
      ? '(min-width: 1024px) 760px, 100vw'
      : `(min-width: 1320px) ${Math.round((1280 * aspectRatio(v)) / total)}px, (min-width: 1024px) ${Math.round((100 * aspectRatio(v)) / total)}vw, ${v.aspect === 'vertical' ? '300px' : '100vw'}`
  return `<div class="films films--${section}">${list.map((v) => film(v, sizes(v))).join('')}</div>`
}

function gallery(photos: Photo[]): string {
  if (!photos.length) return ''
  const highlights = photos.slice(0, 3)
  const grid = photos.slice(highlights.length)
  const tiles = (items: Photo[], featured: boolean) => items.map((p, i) => {
    const sizes = featured
      ? (i === 0 ? '(min-width: 48em) min(61vw, 870px), 100vw' : '(min-width: 48em) min(31vw, 435px), 50vw')
      : '(min-width: 64em) min(23vw, 320px), (min-width: 48em) 30vw, 50vw'
    const size = p.src ? photoSizes[p.src] : p
    const portrait = !featured && size?.width && size.height && size.height > size.width
    return `<li${portrait ? ' class="gallery__portrait"' : ''}>${photo(p, p.alt, 'gallery__photo', sizes, 'crew')}</li>`
  }).join('')
  return `<section class="gallery" id="gallery" aria-labelledby="gallery-title">
    <div class="gallery__heading"><h3 id="gallery-title">Photo highlights</h3><span>${photos.length} photos</span></div>
    <ul class="gallery__highlights" aria-labelledby="gallery-title">${tiles(highlights, true)}</ul>
    ${grid.length ? `<h4 class="gallery__subhead" id="gallery-grid-title">More from camp</h4>
    <ul class="gallery__grid" id="camp-photo-grid" aria-labelledby="gallery-grid-title">${tiles(grid, false)}</ul>
    <div class="gallery__more" hidden>
      <span role="status" data-gallery-count></span>
      <button type="button" class="btn btn--ghost" aria-controls="camp-photo-grid" data-gallery-more>Show more photos <span aria-hidden="true">+</span></button>
    </div>` : ''}
  </section>`
}

function crew(camp: Camp): string {
  const quotes = camp.testimonials.length
    ? `<ul class="quotes">${camp.testimonials
        .map((t, i) => `<li data-reveal style="--i:${i}"><blockquote><p>“${esc(t.quote)}”</p></blockquote><p class="quote__who">${esc(t.name)} <span>${esc(t.detail)}</span></p></li>`)
        .join('')}</ul>`
    : `<div class="crew__invite" data-reveal>
        <p class="crew__invite-title">Were you at a previous Astro Space Camp?</p>
        <p>We’re collecting stories from the ${camp.stats.find((s) => s.label === 'students')?.value.toLocaleString('en-IN') ?? ''}+ students and their parents who came before. Send yours and it may appear here.</p>
        <a class="btn btn--ghost" href="${esc(whatsappHref(camp, `Hi! I attended Astro Space Camp and would like to share my story.`))}"${ext(true)}>${icon.whatsapp} Share your story</a>
      </div>`
  return `<section class="crew" id="crew" aria-labelledby="crew-title">
  <div class="crew__head">
    <p class="kicker" data-reveal>Crew</p>
    <h2 class="h2" id="crew-title" data-split>A decade of crews before yours.</h2>
    <p class="lede" data-reveal>Rockets, gliders, telescopes and a lot of newspaper spacesuits. ${camp.testimonials.length ? 'Photos and campers’ own words' : 'Photos'} from previous Astro Space Camps.</p>
  </div>
  ${films(camp, 'crew')}
  ${gallery(camp.photos.wall)}
  ${quotes}
</section>`
}

type Track = Camp['tracks'][number]
type Batch = Camp['batches'][number]
/** Tracks with the same key cost the same. */
const priceKey = (t: Track) => `${t.earlyBird.amount}|${t.regular.amount}`

function batches(camp: Camp): string {
  const fee = camp.fees
  const v = camp.venue
  const samePrice = camp.tracks.every((t) => priceKey(t) === priceKey(camp.tracks[0]))
  /** Early-bird and regular price for one track. The early-bird deadline belongs to the batch. */
  const priceRows = (t: Track, b: Batch) =>
    [t.earlyBird, t.regular]
      .map((p, i) => {
        const early = i === 0
        const amount = p.amount != null ? `<span class="price__amount">${inr(p.amount)}</span>` : `<span class="price__amount price__amount--tbd">TBD</span>`
        const until = early && b.earlyBirdUntil ? `<span class="price__until">until ${longDate(b.earlyBirdUntil)}</span>` : ''
        // data-until lets ui/basics.ts mark the early-bird row as ended once the date has passed.
        return `<div class="price"${early && b.earlyBirdUntil ? ` data-until="${b.earlyBirdUntil}"` : ''}><span class="price__label">${esc(p.label)}</span>${amount}${until}</div>`
      })
      .join('')
  /** One price table per track, or a single table when every track costs the same. */
  const priceBlock = (b: Batch) => {
    const groups = samePrice
      ? [{ label: `Fee · ${camp.tracks.map((t) => t.label).join(' or ')} track`, rows: priceRows(camp.tracks[0], b) }]
      : camp.tracks.map((t) => ({ label: t.label, rows: priceRows(t, b) }))
    const noneSet = camp.tracks.every((t) => t.earlyBird.amount == null && t.regular.amount == null)
    const pending = noneSet ? `<p class="price__pending">${esc(fee.pendingMessage)}. Register interest and we’ll message you first.</p>` : ''
    return `<div class="prices__tracks">${groups
      .map((g) => `<div class="prices__track"><p class="prices__track-label">${esc(g.label)}</p><div class="prices">${g.rows}</div></div>`)
      .join('')}</div>${pending}`
  }
  const cards = camp.batches
    .map((b, i) => {
      const reg = registerHref(camp, b.id)
      const pay = camp.links.pay ? `<a class="btn btn--ghost" href="${esc(camp.links.pay)}"${ext(true)}>Pay now</a>` : ''
      const schedule = b.scheduleUrl
        ? `<a class="link" href="${esc(b.scheduleUrl)}"${ext(true)}>Camp schedule</a>`
        : `<a class="link" href="#mission-log" data-batch-pick="${b.id}">Day-by-day itinerary</a>`
      const facts: Array<[string, string]> = [
        ['Duration', `${camp.format.days} days / ${camp.format.nights} nights`],
        ['Eligibility', `Grades ${camp.grades.from}–${camp.grades.to}`],
        ['Camp type', camp.format.residential ? 'Residential' : 'Day camp'],
        ['Location', esc(venueLine(camp))],
        ['Accommodation', tbc(v.accommodation)],
        ['Schedule', schedule],
        ['Contact', `<a class="link" href="tel:${esc(camp.contact.phone)}">${esc(camp.contact.whatsappDisplay)}</a>`],
      ]
      return `<article class="patch" data-patch="${b.id}" style="--i:${i}">
        <svg class="patch__emblem" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <defs><path id="ring-${b.id}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs>
          <circle class="patch__ring" cx="60" cy="60" r="57"/><circle class="patch__ring patch__ring--inner" cx="60" cy="60" r="34"/>
          <text class="patch__ringtext"><textPath href="#ring-${b.id}" textLength="272">${esc(b.label.toUpperCase())} · ASC ${camp.year} · ${esc(v.town.toUpperCase())} ·</textPath></text>
          <text class="patch__num" x="60" y="70" text-anchor="middle">${String(i + 1).padStart(2, '0')}</text>
        </svg>
        <header class="patch__head">
          <h3 class="patch__title">${esc(b.label)}</h3>
          ${tentativeBadge(b.tentative)}
          ${b.limitedSeats ? '<span class="badge badge--seats">Limited seats</span>' : ''}
        </header>
        <p class="patch__dates"><time datetime="${b.start}">${longDate(b.start)}</time> – <time datetime="${b.end}">${longDate(b.end)}</time></p>
        <dl class="patch__facts">${facts.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join('')}</dl>
        ${priceBlock(b)}
        <div class="patch__ctas">
          <a class="btn btn--ignite" href="${esc(reg.href)}"${ext(reg.external)} data-magnetic data-register>${registerVerb(camp) === 'Register' ? 'Register' : 'Register interest'} for ${esc(b.label)} ${icon.arrow}</a>
          ${pay}
        </div>
      </article>`
    })
    .join('')
  const dc = camp.dayCamp
  return `<section class="batches" id="batches" aria-labelledby="batches-title">
  <div class="batches__head">
    <p class="kicker" data-reveal>Batches &amp; fees</p>
    <h2 class="h2" id="batches-title" data-split>Choose your mission.</h2>
    <p class="lede" data-reveal>${camp.batches.some((b) => b.tentative) ? 'Both batches are tentative until the organisers confirm them. ' : 'Both batches are confirmed. '}Same programme, two sets of dates.${camp.batches.some((b) => b.limitedSeats) ? ' Seats are limited.' : ''}</p>
  </div>
  <div class="patches">${cards}</div>
  <div class="inclusions" data-reveal>
    <h3 class="h3">Every batch includes</h3>
    <ul class="ticks ticks--grid">${camp.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  </div>
  <a class="daycamp-teaser" href="${esc(dc.path)}" data-reveal>
    <span class="daycamp-teaser__kicker">Grades ${dc.grades.from}–${dc.grades.to}</span>
    <span class="daycamp-teaser__title">A ${esc(dc.label)} for younger explorers is coming.</span>
    <span class="daycamp-teaser__line">${esc(dc.status)}. ${icon.arrow}</span>
  </a>
</section>`
}

function faq(camp: Camp): string {
  const items = camp.faq
    .map(
      (f, i) => `<details class="qa" data-qa>
      <summary class="qa__q" id="faq-q-${i}"><span>${esc(f.q)}</span><span class="qa__icon" aria-hidden="true"></span></summary>
      <div class="qa__a"><div class="qa__inner"><p>${esc(f.a)}</p>${f.confirmed ? '' : '<p class="tbc">To be confirmed by the organisers</p>'}</div></div>
    </details>`,
    )
    .join('')
  return `<section class="faq" id="faq" aria-labelledby="faq-title">
  <div class="faq__head">
    <p class="kicker" data-reveal>Questions parents ask</p>
    <h2 class="h2" id="faq-title" data-split>Before you say yes.</h2>
    <p class="lede" data-reveal>Can’t find it? <a class="link" href="${esc(whatsappHref(camp, `Hi! I have a question about ${camp.name}.`))}"${ext(true)}>Message us on WhatsApp</a> or call <a class="link" href="tel:${esc(camp.contact.phone)}">${esc(camp.contact.whatsappDisplay)}</a>.</p>
  </div>
  <div class="faq__list">${items}</div>
</section>`
}

function footer(camp: Camp): string {
  const socials = camp.links.socials.map((s) => `<li><a class="link" href="${esc(s.url)}"${ext(true)}>${esc(s.label)}</a></li>`).join('')
  const nl = camp.links.newsletterEndpoint
  return `<footer class="reentry" id="contact" aria-labelledby="footer-title">
  <div class="reentry__glow" aria-hidden="true"></div>
  <div class="reentry__inner">
    <h2 class="reentry__title" id="footer-title" data-split>Ready for liftoff?</h2>
    <div class="reentry__ctas">
      <a class="btn btn--ignite btn--lg" href="${esc(registerHref(camp).href)}"${ext(true)} data-magnetic data-register>${registerVerb(camp)} ${icon.arrow}</a>
      <a class="btn btn--ghost btn--lg" href="${esc(whatsappHref(camp, `Hi! I have a question about ${camp.name}.`))}"${ext(true)}>${icon.whatsapp} ${esc(camp.contact.whatsappDisplay)}</a>
    </div>
    <div class="reentry__grid">
      <div class="reentry__orgs"><p class="reentry__label">Organised by</p><div class="orgs">${orgMarks(camp)}</div></div>
      <form class="newsletter" data-newsletter${nl ? ` action="${esc(nl)}" method="post"` : ''} novalidate>
        <label class="reentry__label" for="nl-email">Mission updates by email</label>
        <div class="newsletter__row">
          <input id="nl-email" name="email" type="email" autocomplete="email" placeholder="parent@example.com" required${nl ? '' : ' disabled aria-describedby="nl-status"'}>
          <button class="btn btn--ghost" type="submit"${nl ? '' : ' disabled'}>Subscribe</button>
        </div>
        <p class="newsletter__status" id="nl-status" role="status">${nl ? '' : 'Email sign-up opens soon. Until then, WhatsApp us for updates.'}</p>
      </form>
      <div class="reentry__social"><p class="reentry__label">Follow</p><ul>${socials}</ul><p class="reentry__label reentry__label--gap">Younger students</p><ul><li><a class="link" href="${esc(camp.dayCamp.path)}">${esc(camp.dayCamp.label)}, Grades ${camp.dayCamp.grades.from}–${camp.dayCamp.grades.to}</a></li></ul></div>
    </div>
    <div class="reentry__base">
      ${camp.brand.ascLogo ? logoImg(camp, 'reentry__logo', camp.shortName, ' loading="lazy" decoding="async"') : ''}
      <p>© ${camp.year} ${esc(camp.organizers.map((o) => o.name).join(' × '))} · <span class="reentry__clock" data-ist-clock>${esc(camp.venue.town)}, ${camp.sky.timezoneLabel}</span></p>
    </div>
  </div>
</footer>`
}

function dock(camp: Camp): string {
  const reg = registerHref(camp)
  return `<div class="dock" data-dock>
  <a class="btn btn--ignite" href="${esc(reg.href)}"${ext(reg.external)} data-register>${registerVerb(camp)}</a>
  <a class="btn btn--icon" href="${esc(whatsappHref(camp, `Hi! I have a question about ${camp.name}.`))}"${ext(true)} aria-label="Ask on WhatsApp">${icon.whatsapp}</a>
</div>`
}

function floatingWhatsApp(camp: Camp): string {
  const href = whatsappHref(camp, `Hi, I'm interested in ${camp.name}.`)
  return `<a class="floating-whatsapp" data-floating-whatsapp hidden href="${esc(href)}"${ext(true)}>${icon.whatsapp} Chat on WhatsApp</a>`
}

// ───────────────────────────────── Head ─────────────────────────────────

/** Node id for an organiser in the structured data, e.g. https://www.astrospacecamp.com/#org-genex-space */
const orgId = (camp: Camp, o: { name: string }) => `${camp.site.url}/#org-${o.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

export function renderHead(camp: Camp): string {
  const s = camp.site
  const og = s.url + s.ogImage
  const events = camp.batches.map((b) => {
    // An early-bird Offer (valid until the batch's deadline) and a regular Offer per track; tracks with
    // identical prices are merged. No price set means no offers key at all.
    const availability = b.limitedSeats ? 'https://schema.org/LimitedAvailability' : 'https://schema.org/InStock'
    const priceGroups = new Map<string, Track[]>()
    for (const t of camp.tracks) priceGroups.set(priceKey(t), [...(priceGroups.get(priceKey(t)) ?? []), t])
    const trackOffers = [...priceGroups.values()].flatMap((ts) => {
      const t = ts[0]
      const who = `${ts.map((x) => x.label).join(' or ')} track`
      const base = { '@type': 'Offer', priceCurrency: camp.fees.currency, url: registerHref(camp, b.id).href, availability }
      return [
        ...(t.earlyBird.amount != null
          ? [{ ...base, name: `${who}, ${t.earlyBird.label.toLowerCase()}`, price: t.earlyBird.amount, ...(b.earlyBirdUntil ? { validThrough: `${b.earlyBirdUntil}T23:59:59${camp.sky.utcOffset}` } : {}) }]
          : []),
        ...(t.regular.amount != null ? [{ ...base, name: `${who}, ${t.regular.label.toLowerCase()}`, price: t.regular.amount }] : []),
      ]
    })
    const offers = trackOffers.length ? { offers: trackOffers } : {}
    return {
      '@type': 'Event',
      '@id': `${s.url}/#event-${b.id}`,
      url: `${s.url}/`,
      name: `${camp.name}: ${b.label}${b.tentative ? ' (tentative dates)' : ''}`,
      description: `${b.tentative ? 'Tentative dates, to be confirmed by the organisers. ' : ''}Residential ${camp.format.days}-day space camp for students in Grades ${camp.grades.from}–${camp.grades.to}: ${camp.disciplines.map((d) => d.title.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
      // Dates only: daily start and end times aren't confirmed, so none are published.
      startDate: b.start,
      endDate: b.end,
      // schema.org has no "tentative" status; EventScheduled + explicit description/name is the closest honest encoding.
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: camp.venue.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${camp.venue.street}, ${camp.venue.area}`,
          addressLocality: camp.venue.town,
          addressRegion: camp.venue.state,
          postalCode: camp.venue.postalCode,
          addressCountry: camp.venue.country,
        },
        geo: { '@type': 'GeoCoordinates', latitude: camp.venue.latitude, longitude: camp.venue.longitude },
      },
      image: [og],
      organizer: camp.organizers.map((o) => ({ '@id': orgId(camp, o) })),
      typicalAgeRange: '12-18',
      ...offers,
    }
  })
  const orgs = camp.organizers.map((o) => ({
    '@type': 'Organization',
    '@id': orgId(camp, o),
    name: o.name,
    ...('fullName' in o ? { alternateName: o.fullName } : {}),
    url: o.url,
    description: o.role,
    ...(o.logo ? { logo: { '@type': 'ImageObject', url: s.url + o.logo, width: o.logoSize.width, height: o.logoSize.height } } : {}),
  }))
  // Only answers the organisers have signed off go into the FAQ data.
  const confirmed = camp.faq.filter((f) => f.confirmed)
  const faqPage = confirmed.length
    ? [{ '@type': 'FAQPage', mainEntity: confirmed.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
    : []
  const videos = camp.videos.map((v) => {
    const org = camp.organizers.find((o) => o.name === v.by)
    return {
      '@type': 'VideoObject',
      name: v.title,
      description: v.caption,
      thumbnailUrl: [s.url + photoSource(v.poster).src],
      uploadDate: v.uploadDate,
      duration: v.duration,
      url: watchUrl(v),
      embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(v.youtubeId)}`,
      author: org ? { '@id': orgId(camp, org) } : { '@type': 'Organization', name: v.by },
    }
  })
  const website = {
    '@type': 'WebSite',
    '@id': `${s.url}/#website`,
    url: `${s.url}/`,
    name: camp.shortName,
    inLanguage: s.locale.replace('_', '-'),
    publisher: camp.organizers.map((o) => ({ '@id': orgId(camp, o) })),
  }
  const graph = { '@context': 'https://schema.org', '@graph': [website, ...orgs, ...events, ...faqPage, ...videos] }
  // Batch visibility without JS: the hero radios drive every [data-batch] element via :has().
  const batchCss = camp.batches
    .map(
      (b) =>
        `body:has(#pick-${b.id}:checked) [data-batch]:not([data-batch="${b.id}"]){display:none!important}` +
        `body:has(#pick-${b.id}:checked) .patch[data-patch="${b.id}"]{border-color:rgb(124 196 255 / .55)}`,
    )
    .join('')
  const firstHide = camp.batches.slice(1).map((b) => `[data-batch="${b.id}"]`).join(',')
  const posterCss =
    camp.batches.slice(1).map((b) => `[data-poster="${b.id}"]`).join(',') + '{opacity:0}' +
    camp.batches.map((b) => `body:has(#pick-${b.id}:checked) [data-poster="${b.id}"]{opacity:1}body:has(#pick-${b.id}:checked) [data-poster]:not([data-poster="${b.id}"]){opacity:0}`).join('')
  return `<title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.description)}">
    <link rel="canonical" href="${esc(s.url)}/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${esc(camp.shortName)}">
    <meta property="og:title" content="${esc(camp.name)}: ${esc(camp.heroTitle)}">
    <meta property="og:description" content="${esc(s.description)}">
    <meta property="og:url" content="${esc(s.url)}/">
    <meta property="og:image" content="${esc(og)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(camp.name)}: ${esc(camp.heroTitle)}">
    <meta property="og:locale" content="${esc(s.locale)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#05070d">
    <script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
    <style>@supports not selector(:has(a)){${firstHide}{display:none}}${batchCss}${posterCss}</style>`
}

export function renderBody(camp: Camp): string {
  return [
    `<a class="skip-link" href="#main">Skip to content</a>`,
    preloader(camp),
    header(camp),
    `<main id="main" tabindex="-1">`,
    hero(camp),
    ascent(camp),
    subjects(camp),
    lbl(camp),
    missionLog(camp),
    groundStation(camp),
    crew(camp),
    batches(camp),
    faq(camp),
    `</main>`,
    footer(camp),
    dock(camp),
    floatingWhatsApp(camp),
  ].join('\n')
}

// ───────────────────────────────── Day Camp page (/day-camp/) ─────────────────────────────────

const dayCampUrl = (camp: Camp) => camp.site.url + camp.dayCamp.path

export function renderDayCampHead(camp: Camp): string {
  const s = camp.site
  const dc = camp.dayCamp
  const title = `${dc.label} for Grades ${dc.grades.from}–${dc.grades.to} | ${camp.shortName}`
  const description = `A ${dc.label.toLowerCase()} for Grades ${dc.grades.from}–${dc.grades.to} is coming from ${camp.shortName}. Message us on WhatsApp to hear first when dates, venue and fees are out. Grades ${camp.grades.from}–${camp.grades.to}: residential camp.`
  // The share card (og.jpg) carries the residential camp's headline, so this page shares the plain sky poster instead.
  const og = `${s.url}/posters/sky-${camp.batches[0].id}-1600.jpg`
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${dayCampUrl(camp)}#webpage`,
        url: dayCampUrl(camp),
        name: title,
        inLanguage: s.locale.replace('_', '-'),
        isPartOf: { '@id': `${s.url}/#website` },
        breadcrumb: { '@id': `${dayCampUrl(camp)}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${dayCampUrl(camp)}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: camp.name, item: `${s.url}/` },
          { '@type': 'ListItem', position: 2, name: dc.label, item: dayCampUrl(camp) },
        ],
      },
    ],
  }
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">${dc.indexable ? '' : '\n    <meta name="robots" content="noindex">'}
    <link rel="canonical" href="${esc(dayCampUrl(camp))}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${esc(camp.shortName)}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${esc(dayCampUrl(camp))}">
    <meta property="og:image" content="${esc(og)}">
    <meta property="og:image:width" content="1600">
    <meta property="og:image:height" content="1000">
    <meta property="og:image:alt" content="The night sky, rendered star by star">
    <meta property="og:locale" content="${esc(s.locale)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#05070d">
    <script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`
}

/** The first batch's sky poster as a still hero background, for the simple pages (Day Camp, 404). */
function skyPoster(camp: Camp): string {
  const b = camp.batches[0]
  return `<div class="hero__sky" aria-hidden="true">
      <picture class="hero__poster">
        <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcset="/posters/sky-${b.id}-portrait.avif">
        <source media="(max-aspect-ratio: 4/5)" type="image/jpeg" srcset="/posters/sky-${b.id}-portrait.jpg">
        <source type="image/avif" srcset="/posters/sky-${b.id}-800.avif 800w, /posters/sky-${b.id}-1600.avif 1600w" sizes="100vw">
        <img src="/posters/sky-${b.id}-1600.jpg" srcset="/posters/sky-${b.id}-800.jpg 800w, /posters/sky-${b.id}-1600.jpg 1600w" sizes="100vw" alt="" width="1600" height="1000" fetchpriority="high" decoding="async">
      </picture>
    </div>
    <div class="hero__scrim" aria-hidden="true"></div>`
}

/** Header for the simple pages: the logo links home, and one button goes to the residential camp. */
function pageHeader(camp: Camp): string {
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header is-solid">
  <a class="brand" href="/">${brandMark(camp)}<span class="sr-only">, home</span></a>
  <div class="site-header__actions">
    <a class="btn btn--ghost btn--sm" href="/"><span><span class="hide-sm">Residential camp, </span>Grades ${camp.grades.from}–${camp.grades.to}</span></a>
  </div>
</header>`
}

function pageFooter(camp: Camp): string {
  return `<footer class="daycamp__footer">
  ${camp.brand.ascLogo ? logoImg(camp, 'reentry__logo', camp.shortName, ' loading="lazy" decoding="async"') : ''}
  <p>© ${camp.year} ${esc(camp.organizers.map((o) => o.name).join(' × '))}</p>
</footer>`
}

export function renderDayCampBody(camp: Camp): string {
  const dc = camp.dayCamp
  const notify = whatsappHref(camp, `Hi! Please let me know when details of the ${camp.shortName} ${dc.label} for Grades ${dc.grades.from}–${dc.grades.to} are announced.`)
  return `${pageHeader(camp)}
<main id="main" tabindex="-1">
  <section class="hero hero--daycamp" aria-labelledby="dc-title">
    ${skyPoster(camp)}
    <div class="hero__content">
      <p class="eyebrow">${esc(camp.shortName)} <span class="eyebrow__sep">·</span> ${esc(dc.label)}</p>
      <h1 class="hero__title" id="dc-title">A ${esc(dc.label.toLowerCase())} for Grades&nbsp;${dc.grades.from}–${dc.grades.to}.</h1>
      <p><span class="badge badge--soon">${esc(dc.status)}</span></p>
      <p class="hero__sub">Dates, venue, fees and the programme for the ${esc(dc.label)} will be announced on this page. Message us and we will tell you as soon as they are out.</p>
      <ul class="hero__facts">
        <li><strong>Grades ${dc.grades.from}–${dc.grades.to}</strong></li>
        <li>${esc(dc.label)}</li>
        <li>${esc(dc.status)}</li>
      </ul>
      <div class="hero__ctas">
        <a class="btn btn--ignite" href="${esc(notify)}"${ext(true)}>${icon.whatsapp} Tell me when it opens</a>
        <a class="btn btn--ghost" href="/">Grades ${camp.grades.from}–${camp.grades.to}: the residential camp ${icon.arrow}</a>
      </div>
      <p class="daycamp__contact">Questions? Call or WhatsApp <a class="link" href="tel:${esc(camp.contact.phone)}">${esc(camp.contact.whatsappDisplay)}</a>.</p>
    </div>
  </section>
  ${dc.photo ? `<section class="daycamp__photo" aria-label="From a previous camp">${photo(dc.photo, 'Day Camp', 'crew__photo', '(min-width: 800px) 720px, 100vw', 'daycamp')}</section>` : ''}
</main>
${pageFooter(camp)}`
}

// ─────────────────────────────── 404 (404.html) ───────────────────────────────
// Served by the host for any unknown path, so every link and asset on it is absolute. Not indexed.

export function renderNotFoundHead(camp: Camp): string {
  return `<title>Page not found | ${esc(camp.shortName)}</title>
    <meta name="robots" content="noindex">
    <meta name="theme-color" content="#05070d">`
}

export function renderNotFoundBody(camp: Camp): string {
  const reg = registerHref(camp)
  const help = whatsappHref(camp, `Hi! I was looking for a page on the ${camp.shortName} website and couldn't find it.`)
  return `${pageHeader(camp)}
<main id="main" tabindex="-1">
  <section class="hero hero--daycamp hero--404" aria-labelledby="nf-title">
    ${skyPoster(camp)}
    <div class="hero__content">
      <p class="eyebrow">Error 404 <span class="eyebrow__sep">·</span> Page not found</p>
      <h1 class="hero__title" id="nf-title">This page drifted out of orbit.</h1>
      <p class="hero__sub">The page you were looking for isn’t here. It may have moved when the site was rebuilt for ${camp.year}. Everything about ${esc(camp.name)} is on the home page.</p>
      <div class="hero__ctas">
        <a class="btn btn--ignite" href="/">Back to the home page ${icon.arrow}</a>
        <a class="btn btn--ghost" href="${esc(reg.href)}"${ext(reg.external)}>${registerVerb(camp)}</a>
      </div>
      <ul class="nf__links">
        <li><a class="link" href="/#batches">Batches &amp; fees</a></li>
        <li><a class="link" href="/#mission-log">Itinerary</a></li>
        <li><a class="link" href="/#faq">FAQ</a></li>
        <li><a class="link" href="${esc(camp.dayCamp.path)}">${esc(camp.dayCamp.label)}: Grades ${camp.dayCamp.grades.from}–${camp.dayCamp.grades.to}</a></li>
        <li><a class="link" href="${esc(help)}"${ext(true)}>Ask us on WhatsApp</a></li>
      </ul>
    </div>
  </section>
</main>
${pageFooter(camp)}`
}

// ───────────────────────────────── llms.txt ─────────────────────────────────

/** A plain-text summary for AI assistants (llmstxt.org), built from the same config as the pages. Fees stay out until confirmed. */
export function renderLlmsTxt(camp: Camp): string {
  const s = camp.site
  const v = camp.venue
  const dc = camp.dayCamp
  const orgs = camp.organizers.map((o) => `${'fullName' in o ? `${o.name} (${o.fullName})` : o.name}, ${o.role}`).join('; ')
  return [
    `# ${camp.name}`,
    '',
    `> A residential space exploration experience for school students in Grades ${camp.grades.from}–${camp.grades.to}: ${camp.format.days} days and ${camp.format.nights} nights of ${camp.disciplines.map((d) => d.title.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')} at ${v.name}, ${v.area}, ${v.town}${v.townAlt ? ` (${v.townAlt})` : ''}. Held every year since ${camp.since}.`,
    '',
    `Organised by ${orgs}.`,
    '',
    '## Dates',
    ...camp.batches.map((b) => `- ${b.label}: ${formatRange(b.start, b.end)}${b.tentative ? ' (tentative)' : ''}`),
    '',
    '## Pages',
    `- [${camp.name}](${s.url}/): programme, day-by-day itinerary, venue, batches, fees, FAQ and registration`,
    `- [${dc.label} for Grades ${dc.grades.from}–${dc.grades.to}](${s.url}${dc.path}): ${dc.status.toLowerCase()}`,
    '',
    '## Contact',
    `- Phone and WhatsApp: ${camp.contact.whatsappDisplay}`,
    ...(camp.contact.email ? [`- Email: ${camp.contact.email}`] : []),
    '',
  ].join('\n')
}
