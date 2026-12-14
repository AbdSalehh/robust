/**
 * English pages are rendered from the same components as the Indonesian ones, whose links are
 * Indonesian root paths. This prefixes those paths with /en in the finished HTML of an English page.
 * Files (anything with an extension), framework and API paths, and links marked
 * `data-locale-switch` are left alone.
 */
const ANCHOR_TAG = /<a\b[^>]*>/g
const ROOT_HREF = /(\shref=")(\/(?!\/)[^"]*)"/
const UNLOCALIZED = /^\/(?:en(?:\/|$|#|\?)|_astro\/|_image|api\/|compro\/|images\/|icon\/|fonts\/)/
const HAS_EXTENSION = /\/[^/?#]+\.[a-z0-9]{2,5}(?:[?#]|$)/i

export function localizeLinks(html: string): string {
  return html.replace(ANCHOR_TAG, (tag) => {
    if (tag.includes('data-locale-switch')) return tag

    return tag.replace(ROOT_HREF, (match, attribute: string, path: string) => {
      if (UNLOCALIZED.test(path) || HAS_EXTENSION.test(path)) return match

      return `${attribute}${path === '/' ? '/en' : `/en${path}`}"`
    })
  })
}
