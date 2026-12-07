/**
 * Behaviour that must work for everyone, including reduced motion and the poster-only tier:
 * mobile menu, FAQ keyboard close, batch-switch links, early-bird expiry, film player, photo viewer,
 * newsletter, IST clock, console note.
 */
import { camp } from '../content/camp.config.ts'
import { localSiderealDeg, julianDate } from '../sky/astro.ts'
import { viewer } from './viewer.ts'

function menu(onOpenChange?: (open: boolean) => void) {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')
  const nav = document.getElementById('site-nav')
  if (!btn || !nav) return
  btn.hidden = false
  const mq = matchMedia('(min-width: 64em)')
  const header = btn.closest('header') ?? document.body
  // Everything focusable in the header stays reachable (brand, links, Register, Close); nothing behind the overlay is.
  const focusables = () => Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([hidden])'))
  const set = (open: boolean, restoreFocus = true) => {
    btn.setAttribute('aria-expanded', String(open))
    btn.querySelector('.menu-toggle__label')!.textContent = open ? 'Close' : 'Menu'
    nav.classList.toggle('is-open', open)
    onOpenChange?.(open)
    if (open) nav.querySelector('a')?.focus()
    else if (restoreFocus) btn.focus()
  }
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'))
  nav.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a') && nav.classList.contains('is-open')) set(false, false)
  })
  document.addEventListener('keydown', (e) => {
    if (!nav.classList.contains('is-open')) return
    if (e.key === 'Escape') return set(false)
    if (e.key === 'Tab') {
      // Trap focus inside the open menu (toggle button + links).
      e.preventDefault()
      const f = focusables()
      const i = f.indexOf(document.activeElement as HTMLElement)
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus()
    }
  })
  mq.addEventListener('change', () => mq.matches && nav.classList.contains('is-open') && set(false, false))
}

function faq() {
  document.querySelectorAll<HTMLDetailsElement>('[data-qa]').forEach((d) =>
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && d.open) {
        d.open = false
        d.querySelector('summary')?.focus()
      }
    }),
  )
}

/** "Switch batch" links flip the hero's radio group in place (no scroll jump). */
function batchSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-batch-switch]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault()
      const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="batch"]'))
      const i = inputs.findIndex((x) => x.checked)
      const next = inputs[(i + 1) % inputs.length]
      next.checked = true
      next.dispatchEvent(new Event('change', { bubbles: true }))
    }),
  )
}

/** A batch card's "Day-by-day itinerary" link selects that batch first, so the itinerary shows its dates. */
function batchPick() {
  document.querySelectorAll<HTMLAnchorElement>('[data-batch-pick]').forEach((a) =>
    a.addEventListener('click', () => {
      const input = document.getElementById(`pick-${a.dataset.batchPick}`) as HTMLInputElement | null
      if (!input || input.checked) return
      input.checked = true
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }),
  )
}

/** The page is static, so an early-bird price built before its deadline is marked as ended in the browser afterwards. */
function earlyBird() {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()) // YYYY-MM-DD, India time
  document.querySelectorAll<HTMLElement>('.price[data-until]').forEach((el) => {
    if (today <= (el.dataset.until ?? '')) return
    el.classList.add('price--ended')
    const until = el.querySelector('.price__until')
    if (until) until.textContent = `ended ${until.textContent?.replace(/^until /, '')}`
  })
}

/** Click-to-play film: swaps the poster link for a youtube-nocookie player, so YouTube loads only on request. */
function film() {
  document.querySelectorAll<HTMLAnchorElement>('[data-yt]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // new-tab clicks go to YouTube
      e.preventDefault()
      const iframe = document.createElement('iframe')
      iframe.className = 'film__iframe'
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(a.dataset.yt ?? '')}?autoplay=1&playsinline=1&rel=0`
      iframe.title = a.dataset.ytTitle ?? 'Video'
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      iframe.allowFullscreen = true
      iframe.referrerPolicy = 'strict-origin-when-cross-origin'
      a.replaceWith(iframe)
      iframe.focus()
    }),
  )
}

function gallery(onResize?: () => void) {
  const root = document.querySelector<HTMLElement>('#gallery')
  if (!root) return
  const tiles = Array.from(root.querySelectorAll<HTMLElement>('.gallery__grid > li'))
  const more = root.querySelector<HTMLButtonElement>('[data-gallery-more]')
  const count = root.querySelector<HTMLElement>('[data-gallery-count]')
  const controls = root.querySelector<HTMLElement>('.gallery__more')
  let visible = 8
  if (tiles.length <= visible || !more || !count || !controls) return

  const highlights = root.querySelectorAll('.gallery__highlights > li').length
  const update = () => {
    tiles.forEach((tile, i) => { tile.hidden = i >= visible })
    count.textContent = `Showing ${highlights + visible} of ${highlights + tiles.length} photos`
    more.hidden = visible === tiles.length
  }
  update()
  controls.hidden = false
  more.addEventListener('click', () => {
    const firstNew = tiles[visible]
    visible = Math.min(visible + 12, tiles.length)
    update()
    onResize?.()
    firstNew.querySelector('a')?.focus()
  })
}

function newsletter() {
  const form = document.querySelector<HTMLFormElement>('[data-newsletter]')
  const endpoint = camp.links.newsletterEndpoint
  if (!form || !endpoint) return
  const status = form.querySelector<HTMLElement>('.newsletter__status')!
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const input = form.querySelector<HTMLInputElement>('input[type="email"]')!
    if (!input.checkValidity()) {
      status.textContent = 'Please enter a valid email address.'
      input.focus()
      return
    }
    status.textContent = 'Sending…'
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      status.textContent = 'You’re on the list. We’ll write when dates are confirmed.'
      form.reset()
    } catch (err) {
      console.error('[newsletter] submit failed:', err)
      status.textContent = `Couldn’t subscribe right now. Please WhatsApp us at ${camp.contact.whatsappDisplay}.`
    }
  })
}

function istClock() {
  const el = document.querySelector<HTMLElement>('[data-ist-clock]')
  if (!el) return
  const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })
  const tick = () => (el.textContent = `${camp.venue.town} now: ${fmt.format(new Date())} ${camp.sky.timezoneLabel}`)
  tick()
  setInterval(tick, 30_000)
}

/** The mobile Register dock appears once the hero's own buttons have scrolled away (works in every mode). */
function dock() {
  const el = document.querySelector<HTMLElement>('[data-dock]')
  const heroCtas = document.querySelector<HTMLElement>('.hero__ctas')
  if (!el || !heroCtas || !('IntersectionObserver' in window)) return
  el.classList.add('is-hidden')
  new IntersectionObserver(([entry]) => {
    const above = entry.boundingClientRect.bottom < 0
    el.classList.toggle('is-hidden', entry.isIntersecting || !above)
  }).observe(heroCtas)
}

function floatingWhatsApp() {
  const link = document.querySelector<HTMLAnchorElement>('[data-floating-whatsapp]')
  if (!link) return

  const update = () => {
    link.hidden = window.scrollY < window.innerHeight * 0.8
  }
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  window.addEventListener('pageshow', update)
  update()
}

function consoleNote() {
  const lst = localSiderealDeg(julianDate(Date.now()), camp.venue.longitude) / 15
  const h = Math.floor(lst), m = Math.floor((lst - h) * 60)
  console.log(
    `%c   /\\\n  |==|   ${camp.name}\n  |  |   Local sidereal time over ${camp.venue.town} right now: %s\n /|##|\\  Curious how the sky is computed? See src/sky/astro.ts.\n   ^^`,
    'color:#ff8a1f;font-family:monospace;line-height:1.3',
    `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`,
  )
}

/** `onScrollLock` runs when an overlay (menu, photo viewer) opens or closes, so smooth scrolling can pause. */
export function initBasics(opts: { onScrollLock?: (locked: boolean) => void; onGalleryResize?: () => void } = {}) {
  menu(opts.onScrollLock)
  faq()
  batchSwitch()
  batchPick()
  earlyBird()
  film()
  gallery(opts.onGalleryResize)
  viewer(opts.onScrollLock)
  newsletter()
  istClock()
  dock()
  floatingWhatsApp()
  consoleNote()
}
