declare global {
  interface Window {
    __hrkExternalLinkInterceptorBound?: boolean
  }
}

function interceptExternalLinkClick(event: MouseEvent): void {
  const externalLinkElement = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
    '[data-external-link]',
  )

  if (!externalLinkElement || !externalLinkElement.href) return

  if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return

  event.preventDefault()

  document.dispatchEvent(
    new CustomEvent('open-external-link-dialog', {
      detail: { href: externalLinkElement.href },
    }),
  )
}

if (typeof window !== 'undefined' && !window.__hrkExternalLinkInterceptorBound) {
  window.__hrkExternalLinkInterceptorBound = true
  document.addEventListener('click', interceptExternalLinkClick)
}

export {}
