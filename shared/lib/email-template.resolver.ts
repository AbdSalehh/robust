import { httpClient } from '@/shared/api'
import { escapeHtml } from '@/shared/lib/escape-html'

interface EmailTemplateRecord {
  templateKey: string
  subject: string
  htmlContent: string
}

function bindPlaceholders(
  template: string,
  data: Record<string, string>,
  escapeValues: boolean,
): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_match, key: string) => {
    const value = data[key] ?? ''

    return escapeValues ? escapeHtml(value) : value
  })
}

async function fetchStoredTemplate(templateKey: string): Promise<EmailTemplateRecord | null> {
  try {
    const response = await httpClient.get('/api/v1/email-templates')
    const templates = response.data?.data

    if (!Array.isArray(templates)) {
      return null
    }

    const storedTemplate = templates.find(
      (template: EmailTemplateRecord) => template.templateKey === templateKey,
    )

    if (
      !storedTemplate ||
      !storedTemplate.htmlContent ||
      storedTemplate.htmlContent.trim() === ''
    ) {
      return null
    }

    return storedTemplate
  } catch {
    return null
  }
}

interface ResolvedEmail {
  subject: string | null
  html: string
}

/**
 * Email filters often block the backend domain (*.nextsandbox.top), so upload URLs are rewritten to
 * the site's own proxy (pages/api/v1/uploads/[...key].ts).
 */
function getMediaBaseUrl(): string {
  const fromProcess = typeof process !== 'undefined' ? process.env?.PUBLIC_MEDIA_BASE_URL : ''

  return (
    fromProcess ||
    import.meta.env.PUBLIC_MEDIA_BASE_URL ||
    import.meta.env.PUBLIC_SITE_URL ||
    ''
  ).replace(/\/+$/, '')
}

function sanitizeEmailHtml(htmlContent: string): string {
  const mediaBaseUrl = getMediaBaseUrl()

  return htmlContent
    .replace(
      /https?:\/\/[a-z0-9.-]*nextsandbox\.top(?::\d+)?\/(?:api\/v1\/)?uploads\//gi,
      `${mediaBaseUrl}/api/v1/uploads/`,
    )
    .replace(/https?:\/\/compro-penta\.nextsandbox\.top/g, mediaBaseUrl)
}

export async function resolveEmailTemplate(
  templateKey: string,
  data: Record<string, string>,
): Promise<ResolvedEmail | null> {
  const stored = await fetchStoredTemplate(templateKey)

  if (!stored) {
    return null
  }

  const boundHtml = bindPlaceholders(stored.htmlContent, data, true)
  const sanitizedHtml = sanitizeEmailHtml(boundHtml)

  return {
    subject: stored.subject ? bindPlaceholders(stored.subject, data, false).trim() : null,
    html: sanitizedHtml,
  }
}
