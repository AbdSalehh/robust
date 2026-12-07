import { COMPANY_PROFILE_SLUG } from '@/shared/config/site'
import type { DocumentRecord } from '../model/compro-doc.model'

const HRK_NAME_PATTERN = /haluan|rekadaya|hrk/i

/** Slug keeps only lowercase letters, digits, and hyphens so it is safe in URLs and file names. */
export function normalizeSlug(rawSlug: string): string {
  const cleanSlug = rawSlug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 60)

  return HRK_NAME_PATTERN.test(cleanSlug) || !cleanSlug ? COMPANY_PROFILE_SLUG : cleanSlug
}

export function pickPdfUrl(record?: DocumentRecord | null): string {
  return record?.pdfFile ?? record?.pdf_file ?? ''
}

/** Public hosts are forced to https; relative URLs are prefixed with the backend base. */
export function normalizeUploadUrl(rawUrl: string, backendBaseUrl: string): string {
  if (!rawUrl) return rawUrl

  try {
    const parsedUrl = new URL(rawUrl)

    if (parsedUrl.hostname !== 'localhost' && parsedUrl.protocol === 'http:') {
      parsedUrl.protocol = 'https:'
    }

    return parsedUrl.toString()
  } catch {
    return rawUrl.startsWith('/') ? `${backendBaseUrl}${rawUrl}` : rawUrl
  }
}

export function buildDownloadFilename(rawSlug?: string): string {
  const safeSlug = (rawSlug || 'hrk').toLowerCase().replace(/[^a-z0-9-]/g, '') || 'hrk'

  return safeSlug === 'hrk'
    ? 'company-profile-haluan-rekadaya-konsultindo.pdf'
    : `company-profile-${safeSlug}.pdf`
}
