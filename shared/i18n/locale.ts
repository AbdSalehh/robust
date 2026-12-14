/**
 * The site speaks Bahasa Indonesia at the root and English under /en. Copy lives next to the code
 * that renders it as `Localized<T>` records; links stay written as Indonesian root paths and the
 * middleware prefixes them on English pages.
 */
export const LOCALES = ['id', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export type Localized<T> = Record<Locale, T>

export const DEFAULT_LOCALE: Locale = 'id'

const EN_PREFIX = '/en'

export function toLocale(value: string | undefined): Locale {
  return value === 'en' ? 'en' : 'id'
}

/** The path without a leading /en, as the Indonesian routes know it. */
export function stripLocale(pathname: string): string {
  if (pathname === EN_PREFIX || pathname === `${EN_PREFIX}/`) return '/'
  if (pathname.startsWith(`${EN_PREFIX}/`)) return pathname.slice(EN_PREFIX.length)

  return pathname
}

export function localizePath(path: string, locale: Locale): string {
  const bare = stripLocale(path)
  if (locale === 'id') return bare

  return bare === '/' ? EN_PREFIX : `${EN_PREFIX}${bare}`
}

export const LOCALE_META: Localized<{ lang: string; og: string; date: string; label: string }> = {
  id: { lang: 'id', og: 'id_ID', date: 'id-ID', label: 'Bahasa Indonesia' },
  en: { lang: 'en', og: 'en_US', date: 'en-GB', label: 'English' },
}
