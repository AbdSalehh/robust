import type { APIRoute } from 'astro'

export const prerender = false

/** Dynamic robots.txt so the sitemap URL follows PUBLIC_SITE_URL in each environment. */
export const GET: APIRoute = ({ site, url }) => {
  const baseUrl = (import.meta.env.PUBLIC_SITE_URL || site?.toString() || url.origin).replace(
    /\/$/,
    '',
  )

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /compro/',
    'Disallow: /api/',
    '',
    `Sitemap: ${baseUrl}/sitemap-index.xml`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
