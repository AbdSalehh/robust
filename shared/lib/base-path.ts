/**
 * The deploy base: '' on the own domain, '/<repo>' on a GitHub Pages project site. Astro prefixes
 * its own assets; site links and public files written as '/path' go through these helpers.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

const ROOT_URL_ATTRIBUTE = /(\s(?:href|src|poster|action)=")(\/(?!\/)[^"]*)"/g

function isPrefixed(path: string): boolean {
  return path === BASE || path.startsWith(`${BASE}/`)
}

export function withBase(path: string): string {
  if (!BASE || !path.startsWith('/') || path.startsWith('//') || isPrefixed(path)) return path

  return `${BASE}${path}`
}

/** The path as the routes know it, without the deploy base. */
export function stripBase(path: string): string {
  if (!BASE || !isPrefixed(path)) return path

  return path.slice(BASE.length) || '/'
}

/** Prefixes root-relative attributes and absolute URLs on the site's own origin in a page. */
export function prefixRootUrls(html: string, siteOrigin: string): string {
  if (!BASE) return html

  const ownOrigin = new RegExp(
    `(\\s(?:href|content)=")(${siteOrigin.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')})(/[^"]*)"`,
    'g',
  )

  return html
    .replace(
      ROOT_URL_ATTRIBUTE,
      (_match, attribute: string, path: string) => `${attribute}${withBase(path)}"`,
    )
    .replace(
      ownOrigin,
      (_match, attribute: string, origin: string, path: string) =>
        `${attribute}${origin}${withBase(path)}"`,
    )
}
