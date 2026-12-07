/**
 * Behaviour that must work for everyone, including reduced motion and the poster-only tier:
 * mobile menu, FAQ keyboard close, batch-switch links, early-bird expiry, film player, photo viewer,
 * newsletter, IST clock, console note.
 */
import { camp } from '../content/camp.config.ts'
import { localSiderealDeg, julianDate } from '../sky/astro.ts'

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

/**
 * Photo viewer: a click on a wall photo opens it full size in a modal <dialog> with its caption.
 * Arrow keys (or a swipe) step through the photos in the same `data-zoom` group, Esc or a click
 * outside the photo closes it, and focus returns to the tile of the photo last shown. Without JS
 * the tile is a plain link to the full-size file.
 */
export function viewer(onLock?: (locked: boolean) => void) {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-zoom]'))
  if (!links.length || typeof HTMLDialogElement !== 'function') return
  const dialog = document.createElement('dialog')
  dialog.className = 'viewer'
  dialog.setAttribute('aria-label', 'Photo viewer')
  dialog.innerHTML = `<figure class="viewer__figure"><img class="viewer__img" alt=""><figcaption class="viewer__caption"><span class="viewer__text"></span> <span class="viewer__count"></span></figcaption></figure>
    <button class="viewer__btn viewer__close" type="button"><span aria-hidden="true">×</span><span class="sr-only">Close photo</span></button>
    <button class="viewer__btn viewer__prev" type="button"><span aria-hidden="true">‹</span><span class="sr-only">Previous photo</span></button>
    <button class="viewer__btn viewer__next" type="button"><span aria-hidden="true">›</span><span class="sr-only">Next photo</span></button>`
  document.body.append(dialog)
  const img = dialog.querySelector<HTMLImageElement>('.viewer__img')!
  const text = dialog.querySelector<HTMLElement>('.viewer__text')!
  const count = dialog.querySelector<HTMLElement>('.viewer__count')!
  const prev = dialog.querySelector<HTMLButtonElement>('.viewer__prev')!
  const next = dialog.querySelector<HTMLButtonElement>('.viewer__next')!
  let group: HTMLAnchorElement[] = []
  let index = 0

  const show = (i: number) => {
    index = (i + group.length) % group.length
    const link = group[index]
    const thumb = link.querySelector('img')
    img.removeAttribute('src') // don't flash the previous photo while the next one loads
    img.width = Number(thumb?.getAttribute('width')) || 0
    img.height = Number(thumb?.getAttribute('height')) || 0
    img.alt = thumb?.alt ?? ''
    img.src = link.href
    text.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent ?? ''
    count.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : ''
    for (const d of [-1, 1]) new Image().src = group[(index + d + group.length) % group.length].href // preload neighbours
  }
  const step = (d: number) => group.length > 1 && show(index + d)

  links.forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // new-tab clicks open the file
      e.preventDefault()
      group = links.filter((l) => l.dataset.zoom === a.dataset.zoom)
      prev.hidden = next.hidden = group.length < 2
      show(group.indexOf(a))
      onLock?.(true)
      dialog.showModal()
      dialog.querySelector<HTMLButtonElement>('.viewer__close')!.focus()
    }),
  )
  prev.addEventListener('click', () => step(-1))
  next.addEventListener('click', () => step(1))
  dialog.querySelector('.viewer__close')!.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close()) // the backdrop area
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1)
    else if (e.key === 'ArrowRight') step(1)
    else return
    e.preventDefault()
  })
  let startX: number | null = null
  dialog.addEventListener('pointerdown', (e) => (startX = e.pointerType === 'mouse' ? null : e.clientX))
  dialog.addEventListener('pointerup', (e) => {
    if (startX === null) return
    const dx = e.clientX - startX
    startX = null
    if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
  })
  dialog.addEventListener('close', () => {
    onLock?.(false)
    group[index]?.focus()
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
export function initBasics(opts: { onScrollLock?: (locked: boolean) => void } = {}) {
  menu(opts.onScrollLock)
  faq()
  batchSwitch()
  batchPick()
  earlyBird()
  film()
  viewer(opts.onScrollLock)
  newsletter()
  istClock()
  dock()
  consoleNote()
}
