/**
 * Section links without a hash in the address bar. Elements carry data-scroll-to="<id>"; anchors
 * also keep a plain path href, so without JavaScript they still reach the right page.
 * A link to another page stores the target, and the next page load scrolls to it.
 */
const PENDING_TARGET_KEY = 'hrk-scroll-target'

function scrollToSection(id: string, immediate: boolean): void {
  const target = document.getElementById(id)

  if (!target) return

  if (document.documentElement.classList.contains('lenis')) {
    document.dispatchEvent(new CustomEvent('lenis-scroll-to', { detail: { target, immediate } }))
  } else {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: immediate || reduceMotion ? 'instant' : 'smooth' })
  }

  /** Skip links move keyboard focus too, not just the viewport. */
  if (target.tagName === 'MAIN') {
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  }
}

function handleClick(event: MouseEvent): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey
  )
    return

  const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-scroll-to]')
  const id = trigger?.dataset.scrollTo

  if (!trigger || !id) return

  const path =
    trigger instanceof HTMLAnchorElement ? new URL(trigger.href).pathname : location.pathname

  if (path === location.pathname) {
    event.preventDefault()
    scrollToSection(id, false)

    return
  }

  sessionStorage.setItem(PENDING_TARGET_KEY, id)
}

function scrollToPendingTarget(): void {
  const id = sessionStorage.getItem(PENDING_TARGET_KEY)

  if (!id) return

  sessionStorage.removeItem(PENDING_TARGET_KEY)
  /** After SmoothScroll and the router have reset the page to the top. */
  requestAnimationFrame(() => scrollToSection(id, true))
}

/** Capture phase, so this runs before ClientRouter claims the click for its own navigation. */
document.addEventListener('click', handleClick, { capture: true })
document.addEventListener('astro:page-load', scrollToPendingTarget)
