import type { APIRoute } from 'astro'
import { FORWARDED_REQUEST_HEADERS, SAFE_UPLOAD_KEY, uploadService } from '@/entities/upload'

export const prerender = false

/**
 * Reverse proxy for backend uploads on the site's own domain: email filters often block the backend domain.
 */
const proxy: APIRoute = async ({ params, request }) => {
  const key = params.key ?? ''

  if (!SAFE_UPLOAD_KEY.test(key) || key.includes('..')) {
    return new Response('Not found', { status: 404 })
  }

  const requestHeaders: Record<string, string> = {}

  for (const headerName of FORWARDED_REQUEST_HEADERS) {
    const headerValue = request.headers.get(headerName)

    if (headerValue) requestHeaders[headerName] = headerValue
  }

  const method = request.method === 'HEAD' ? 'HEAD' : 'GET'
  let upstream: Awaited<ReturnType<typeof uploadService.fetchFile>>

  try {
    upstream = await uploadService.fetchFile(key, method, requestHeaders)
  } catch {
    return new Response('Upstream unavailable', { status: 502 })
  }

  const isUsableStatus =
    (upstream.status >= 200 && upstream.status < 300) || upstream.status === 304

  if (!isUsableStatus) {
    await upstream.body?.cancel()

    return new Response('Not found', { status: upstream.status === 404 ? 404 : 502 })
  }

  /** File names are random and never overwritten; the CSP blocks scripts inside served SVGs. */
  upstream.headers.set('cache-control', 'public, max-age=2592000, immutable')
  upstream.headers.set('x-content-type-options', 'nosniff')
  upstream.headers.set(
    'content-security-policy',
    "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
  )
  upstream.headers.set('access-control-allow-origin', '*')

  return new Response(method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers: upstream.headers,
  })
}

export const GET = proxy
export const HEAD = proxy
