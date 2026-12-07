type ToastType = 'success' | 'error'

const TOAST_LIFETIME_MS = 4000
const TOAST_TRANSITION_MS = 400

const toastIconPaths: Record<ToastType, string> = {
  success:
    'M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z',
  error:
    'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z',
}

const toastBaseClass =
  'flex w-full translate-y-full items-center gap-1.5 border p-4 text-[0.8125rem] text-white opacity-0 shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-[transform,opacity] duration-400 [overflow-wrap:anywhere] motion-reduce:transition-none'

const toastTypeClasses: Record<ToastType, string> = {
  success: 'border-night bg-night',
  error: 'border-primary bg-primary',
}

function getToaster(): HTMLElement {
  const existingToaster = document.querySelector<HTMLElement>('[data-toaster]')

  if (existingToaster) return existingToaster

  const toaster = document.createElement('ol')
  toaster.dataset.toaster = ''
  toaster.setAttribute('popover', 'manual')
  toaster.setAttribute('aria-label', 'Notifications')
  toaster.className = toasterClass
  document.body.append(toaster)

  return toaster
}

/** Re-showing the popover moves it above any modal dialog opened since the last toast. */
function bringToasterToFront(toaster: HTMLElement): void {
  if (toaster.matches(':popover-open')) toaster.hidePopover()

  toaster.showPopover()
}

function createToastElement(type: ToastType, message: string): HTMLLIElement {
  const toastElement = document.createElement('li')
  toastElement.setAttribute('role', type === 'error' ? 'alert' : 'status')
  toastElement.classList.add(...toastBaseClass.split(' '), ...toastTypeClasses[type].split(' '))

  toastElement.innerHTML = `<span class="relative flex size-4 shrink-0 items-center justify-start text-white"><svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" aria-hidden="true" class="shrink-0"><path fill-rule="evenodd" clip-rule="evenodd" d="${toastIconPaths[type]}"></path></svg></span><span class="flex min-w-0 flex-1 flex-col gap-0.5"><span class="leading-normal font-medium"></span></span>`

  const titleElement = toastElement.querySelector('.font-medium')

  if (titleElement) titleElement.textContent = message

  return toastElement
}

function dismissToast(toaster: HTMLElement, toastElement: HTMLLIElement): void {
  toastElement.classList.add('opacity-0')

  window.setTimeout(() => {
    toastElement.remove()

    if (toaster.childElementCount === 0 && toaster.matches(':popover-open')) {
      toaster.hidePopover()
    }
  }, TOAST_TRANSITION_MS)
}

function showToast(type: ToastType, message: string): void {
  const toaster = getToaster()
  const toastElement = createToastElement(type, message)

  toaster.append(toastElement)
  bringToasterToFront(toaster)

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toastElement.classList.remove('translate-y-full', 'opacity-0'))
  })

  window.setTimeout(() => dismissToast(toaster, toastElement), TOAST_LIFETIME_MS)
}

export const toasterClass =
  'inset-auto right-6 bottom-6 m-0 flex w-89 flex-col gap-3.5 overflow-visible border-0 bg-transparent p-0 font-sans max-[600px]:right-4 max-[600px]:bottom-4 max-[600px]:left-4 max-[600px]:w-auto'

export const toast = {
  success: (message: string) => showToast('success', message),
  error: (message: string) => showToast('error', message),
}
