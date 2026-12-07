export type ThemePreference = 'light' | 'dark' | 'system'

/** Read by the inline script in BaseLayout too, which applies the theme before first paint. */
export const THEME_STORAGE_KEY = 'hrk-theme'

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

/** Light unless the visitor picked otherwise; System is a choice, not the default. */
export function getThemePreference(): ThemePreference {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)

  return stored === 'dark' || stored === 'system' ? stored : 'light'
}

export function resolvesToDark(preference: ThemePreference): boolean {
  return preference === 'dark' || (preference === 'system' && darkQuery().matches)
}

export function applyTheme(root: HTMLElement = document.documentElement): void {
  root.classList.toggle('dark', resolvesToDark(getThemePreference()))
}

export function setThemePreference(preference: ThemePreference): void {
  localStorage.setItem(THEME_STORAGE_KEY, preference)

  applyTheme()
  document.dispatchEvent(new CustomEvent('theme-change', { detail: preference }))
}

/** ClientRouter swaps in a fresh <html>, and the OS setting can change while the page is open. */
export function keepThemeInSync(): void {
  document.addEventListener('astro:before-swap', (event) =>
    applyTheme(event.newDocument.documentElement),
  )
  darkQuery().addEventListener('change', () => {
    if (getThemePreference() === 'system') applyTheme()
  })
}
