import { defineMiddleware } from 'astro:middleware'
import { prefixRootUrls } from '@/shared/lib/base-path'
import { cleanHtml } from '@/shared/lib/clean-html'
import { localizeLinks, toLocale } from '@/shared/i18n'

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next()
  const isHtml = response.headers.get('content-type')?.includes('text/html') ?? false
  const isEnglish = toLocale(context.currentLocale) === 'en'

  if (!isHtml || (!import.meta.env.PROD && !isEnglish)) return response

  const headers = new Headers(response.headers)
  headers.delete('content-length')

  let html = await response.text()
  if (isEnglish) html = localizeLinks(html)
  if (import.meta.env.PROD) {
    const siteOrigin = context.site?.origin ?? context.url.origin
    html = prefixRootUrls(await cleanHtml(html), siteOrigin)
  }

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
})
