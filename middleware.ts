import { defineMiddleware } from 'astro:middleware'
import { prefixRootUrls } from '@/shared/lib/base-path'
import { cleanHtml } from '@/shared/lib/clean-html'

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next()

  if (!import.meta.env.PROD || !response.headers.get('content-type')?.includes('text/html')) {
    return response
  }

  const headers = new Headers(response.headers)
  headers.delete('content-length')

  const siteOrigin = context.site?.origin ?? context.url.origin
  const html = prefixRootUrls(await cleanHtml(await response.text()), siteOrigin)

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
})
