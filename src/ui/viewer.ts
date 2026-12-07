// Kept apart from basics.ts (no site config import) so the Day Camp page can load it on its own.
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
  let opener: HTMLAnchorElement | undefined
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
    // The caption if the photo has one, otherwise its description (gallery photos carry alt text only).
    text.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || img.alt
    count.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : ''
    for (const d of [-1, 1]) new Image().src = group[(index + d + group.length) % group.length].href // preload neighbours
  }
  const step = (d: number) => group.length > 1 && show(index + d)

  links.forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // new-tab clicks open the file
      e.preventDefault()
      opener = a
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
    const last = group[index]
    const target = last?.closest('[hidden]') ? opener : last
    target?.focus()
  })
}
