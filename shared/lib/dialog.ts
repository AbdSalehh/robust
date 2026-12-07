const returnFocusTargets = new WeakMap<HTMLDialogElement, Element | null>()
let openDialogCount = 0
let pointerDownTarget: EventTarget | null = null

function lockPageScroll(): void {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`
  }

  document.documentElement.classList.add('overflow-hidden')
  document.dispatchEvent(new CustomEvent('lenis-stop'))
}

function unlockPageScroll(): void {
  document.body.style.paddingRight = ''
  document.documentElement.classList.remove('overflow-hidden')
  document.dispatchEvent(new CustomEvent('lenis-start'))
}

function handleDialogClose(event: Event): void {
  const dialog = event.currentTarget as HTMLDialogElement
  const returnFocusTarget = returnFocusTargets.get(dialog)

  openDialogCount = Math.max(0, openDialogCount - 1)

  if (openDialogCount === 0) {
    unlockPageScroll()
  }

  if (returnFocusTarget instanceof HTMLElement && returnFocusTarget.isConnected) {
    returnFocusTarget.focus({ preventScroll: true })
  }
}

/** Manual popovers such as the toaster stay above a dialog opened after them. */
function raiseManualPopovers(): void {
  document.querySelectorAll<HTMLElement>('[popover="manual"]').forEach((popover) => {
    if (!popover.matches(':popover-open')) return

    popover.hidePopover()
    popover.showPopover()
  })
}

export function findDialog(name: string): HTMLDialogElement | null {
  return document.querySelector<HTMLDialogElement>(`dialog[data-dialog="${name}"]`)
}

/**
 * Opens a native modal dialog; the page and Lenis stay locked until the last open dialog closes.
 */
export function openDialog(dialog: HTMLDialogElement): void {
  if (dialog.open) return

  returnFocusTargets.set(dialog, document.activeElement)
  dialog.addEventListener('close', handleDialogClose, { once: true })
  dialog.showModal()
  raiseManualPopovers()
  openDialogCount += 1

  if (openDialogCount === 1) {
    lockPageScroll()
  }
}

export function closeDialog(dialog: HTMLDialogElement | null): void {
  if (dialog?.open) dialog.close()
}

function bindDialogDismissal(): void {
  document.addEventListener('pointerdown', (event) => {
    pointerDownTarget = event.target
  })

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null
    const closeButton = target?.closest('[data-dialog-close]')

    if (closeButton) {
      closeDialog(closeButton.closest('dialog'))

      return
    }

    /** The dialog element itself is the backdrop area around the card; drags that end there do not count. */
    if (
      target instanceof HTMLDialogElement &&
      target.dataset.dialog &&
      pointerDownTarget === target
    ) {
      closeDialog(target)
    }
  })

  document.addEventListener('astro:before-swap', () => {
    document.querySelectorAll<HTMLDialogElement>('dialog[data-dialog][open]').forEach(closeDialog)
  })
}

declare global {
  interface Window {
    __hrkDialogDismissalBound?: boolean
  }
}

if (typeof window !== 'undefined' && !window.__hrkDialogDismissalBound) {
  window.__hrkDialogDismissalBound = true
  bindDialogDismissal()
}
