import type { Locale } from '@/shared/i18n'

export interface DownloadRequestPayload {
  fullName: string
  email: string
  company: string
  position: string
  whitepaperSlug: string
  verificationToken: string
}

export interface DocumentRecord {
  pdfFile?: string
  pdf_file?: string
  name?: string
  title?: string
}

export interface DocumentDetails {
  pdfUrl: string
  documentTitle: string
}

export interface PdfFile {
  content: ArrayBuffer | null
  status?: number
}

export interface ComproDocState {
  isSubmitting: boolean
}

export interface DownloadSubmitResult {
  errorMessage: string | null
}

export interface LeadCaptureDialogDetail {
  title: string
  slug: string
}

export const DEFAULT_LEAD_CAPTURE_TITLE = 'Unduh brosur robustapp'

export const DEFAULT_LEAD_CAPTURE_TITLE_EN = 'Download the robustapp brochure'

export function getLeadCaptureTitle(locale: Locale = 'id'): string {
  return locale === 'en' ? DEFAULT_LEAD_CAPTURE_TITLE_EN : DEFAULT_LEAD_CAPTURE_TITLE
}

export const COMPRO_DOC_ENDPOINTS = {
  downloadRequest: '/api/v1/download-requests',
  document: (slug: string) => `/api/v1/documents/${slug}`,
} as const
