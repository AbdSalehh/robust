import { COMPANY_PROFILE_SLUG, company } from '@/shared/config/site'

declare global {
  interface Window {
    __hrkDialogTriggersBound?: boolean
  }
}

/**
 * [data-open-contact-dialog] and [data-open-company-profile-dialog] anywhere in static markup open
 * their dialogs; bound once so it survives ClientRouter navigations.
 */
function handleDialogTriggerClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null

  if (target?.closest('[data-open-contact-dialog]')) {
    event.preventDefault()
    document.dispatchEvent(new CustomEvent('open-contact-dialog'))

    return
  }

  if (target?.closest('[data-open-company-profile-dialog]')) {
    event.preventDefault()
    document.dispatchEvent(
      new CustomEvent('open-lead-capture-dialog', {
        detail: {
          title: `Company Profile ${company.shortName}`,
          slug: COMPANY_PROFILE_SLUG,
        },
      }),
    )
  }
}

if (typeof window !== 'undefined' && !window.__hrkDialogTriggersBound) {
  window.__hrkDialogTriggersBound = true
  document.addEventListener('click', handleDialogTriggerClick)
}

export {}
