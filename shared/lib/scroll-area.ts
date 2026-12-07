interface ScrollMetrics {
  offset: number
  size: number
  viewport: number
}

interface ScrollSource {
  read(): ScrollMetrics
  scrollTo(offset: number): void
  events: EventTarget
}

const MIN_THUMB_SIZE = 24
const ACTIVE_DURATION = 900

/** Draws a custom thumb for any scroll source; the native scrollbar is hidden with the scrollbar-hidden utility. */
function bindScrollbar(track: HTMLElement, thumb: HTMLElement, source: ScrollSource): () => void {
  let activeTimer = 0

  function geometry() {
    const metrics = source.read()
    const scrollable = metrics.size - metrics.viewport
    const trackSize = track.clientHeight
    const thumbSize = Math.max(MIN_THUMB_SIZE, (metrics.viewport / metrics.size) * trackSize)

    return { ...metrics, scrollable, trackSize, thumbSize, travel: trackSize - thumbSize }
  }

  function update(): void {
    const { offset, scrollable, thumbSize, travel } = geometry()

    track.dataset.state = scrollable > 1 ? 'visible' : 'hidden'
    if (scrollable <= 1) return

    thumb.style.setProperty('--thumb-size', `${thumbSize}px`)
    thumb.style.setProperty('--thumb-offset', `${(offset / scrollable) * travel}px`)
  }

  function markActive(): void {
    track.dataset.active = ''
    window.clearTimeout(activeTimer)
    activeTimer = window.setTimeout(() => delete track.dataset.active, ACTIVE_DURATION)
  }

  function onScroll(): void {
    update()
    markActive()
  }

  thumb.addEventListener('pointerdown', (event) => {
    event.preventDefault()
    event.stopPropagation()
    thumb.setPointerCapture(event.pointerId)

    const start = { pointer: event.clientY, offset: source.read().offset }
    const { scrollable, travel } = geometry()

    const onMove = (moveEvent: PointerEvent) => {
      source.scrollTo(start.offset + ((moveEvent.clientY - start.pointer) * scrollable) / travel)
    }
    const onUp = () => {
      thumb.removeEventListener('pointermove', onMove)
      thumb.removeEventListener('pointerup', onUp)
      thumb.removeEventListener('pointercancel', onUp)
      delete track.dataset.dragging
    }

    track.dataset.dragging = ''
    thumb.addEventListener('pointermove', onMove)
    thumb.addEventListener('pointerup', onUp)
    thumb.addEventListener('pointercancel', onUp)
  })

  track.addEventListener('pointerdown', (event) => {
    if (event.target !== track) return

    const { scrollable, thumbSize, travel } = geometry()
    const position = event.clientY - track.getBoundingClientRect().top - thumbSize / 2

    source.scrollTo((Math.min(Math.max(position, 0), travel) / travel) * scrollable)
  })

  source.events.addEventListener('scroll', onScroll, { passive: true })
  update()

  return update
}

function setupElementArea(root: HTMLElement): void {
  const viewport = root.querySelector<HTMLElement>(':scope > [data-scroll-area-viewport]')
  const track = root.querySelector<HTMLElement>(':scope > [data-scroll-area-track]')
  const thumb = track?.querySelector<HTMLElement>('[data-scroll-area-thumb]')

  if (!viewport || !track || !thumb) return

  const update = bindScrollbar(track, thumb, {
    events: viewport,
    read: () => ({
      offset: viewport.scrollTop,
      size: viewport.scrollHeight,
      viewport: viewport.clientHeight,
    }),
    scrollTo: (offset) => viewport.scrollTo({ top: offset, behavior: 'instant' }),
  })

  /** Dialog bodies are filled after load, so content changes are watched as well as size changes. */
  new ResizeObserver(update).observe(viewport)
  new MutationObserver(update).observe(viewport, {
    childList: true,
    subtree: true,
    characterData: true,
  })
}

/** While Lenis animates it overrides native scrolling, so drags go through it (SmoothScroll listens for lenis-scroll-to). */
function setupPageScrollbar(track: HTMLElement): void {
  const thumb = track.querySelector<HTMLElement>('[data-scroll-area-thumb]')

  if (!thumb) return

  const update = bindScrollbar(track, thumb, {
    events: window,
    read: () => ({
      offset: window.scrollY,
      size: document.documentElement.scrollHeight,
      viewport: window.innerHeight,
    }),
    scrollTo: (offset) => {
      if (document.documentElement.classList.contains('lenis')) {
        document.dispatchEvent(new CustomEvent('lenis-scroll-to', { detail: offset }))
      } else {
        window.scrollTo({ top: offset, behavior: 'instant' })
      }
    },
  })

  window.addEventListener('resize', update)
  new ResizeObserver(update).observe(document.body)
}

export function setupScrollAreas(): void {
  document
    .querySelectorAll<HTMLElement>('[data-scroll-area]:not([data-scroll-bound])')
    .forEach((root) => {
      root.dataset.scrollBound = ''
      setupElementArea(root)
    })

  const pageTrack = document.querySelector<HTMLElement>(
    '[data-page-scrollbar]:not([data-scroll-bound])',
  )

  if (pageTrack) {
    pageTrack.dataset.scrollBound = ''
    setupPageScrollbar(pageTrack)
  }
}
