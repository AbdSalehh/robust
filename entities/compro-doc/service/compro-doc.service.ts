import { apiBaseUrl, externalHttpClient, httpClient } from '@/shared/api'
import { resolveEmailTemplate } from '@/shared/lib/email-template.resolver'
import { sendMail, type EmailResult } from '@/shared/lib/mailer'
import { company } from '@/shared/config/site'
import type { ApiResponse } from '@/shared/types'
import { buildWhitepaperEmailHtml } from '../lib/compro-email.template'
import { normalizeUploadUrl, pickPdfUrl } from '../lib/compro-doc-url'
import {
  COMPRO_DOC_ENDPOINTS,
  type DocumentDetails,
  type DocumentRecord,
  type DownloadRequestPayload,
  type PdfFile,
} from '../model/compro-doc.model'

export const comproDocService = {
  /**
   * Records the lead in the backend's download_requests table; job_title comes from the form's position.
   * The visitor's IP is forwarded so the backend rate limit counts visitors, not this server.
   */
  submitDownloadRequest: async (
    payload: DownloadRequestPayload,
    clientAddress: string,
  ): Promise<void> => {
    await httpClient.post<ApiResponse<null>>(
      COMPRO_DOC_ENDPOINTS.downloadRequest,
      {
        fullName: payload.fullName,
        email: payload.email,
        company: payload.company,
        jobTitle: payload.position,
        whitepaperSlug: payload.whitepaperSlug,
        verificationToken: payload.verificationToken,
      },
      {
        headers: { 'X-Forwarded-For': clientAddress },
      },
    )
  },

  getDocumentDetails: async (slug: string): Promise<DocumentDetails> => {
    const fallbackTitle = `Company Profile ${company.legalName}`

    try {
      const { data: response } = await httpClient.get<ApiResponse<DocumentRecord>>(
        COMPRO_DOC_ENDPOINTS.document(slug),
      )

      return {
        pdfUrl: pickPdfUrl(response?.data),
        documentTitle: response?.data?.title ?? response?.data?.name ?? fallbackTitle,
      }
    } catch {
      return { pdfUrl: '', documentTitle: fallbackTitle }
    }
  },

  resolvePdfUrl: (pdfUrl: string): string => normalizeUploadUrl(pdfUrl, apiBaseUrl),

  fetchPdfFile: async (pdfUrl: string): Promise<PdfFile> => {
    try {
      const response = await externalHttpClient.get<ArrayBuffer>(pdfUrl, {
        responseType: 'arraybuffer',
        validateStatus: () => true,
      })

      if (response.status < 200 || response.status >= 300) {
        return { content: null, status: response.status }
      }

      return { content: response.data, status: response.status }
    } catch {
      return { content: null }
    }
  },

  sendDownloadEmail: async (
    recipientEmail: string,
    recipientName: string,
    whitepaperTitle: string,
    downloadUrl: string,
  ): Promise<EmailResult> => {
    const titleText = whitepaperTitle?.trim() || `Company Profile ${company.legalName}`
    const storedTemplate = await resolveEmailTemplate('company_profile', {
      recipientName,
      companyProfileTitle: titleText,
      downloadUrl,
    })

    const subject =
      storedTemplate?.subject ||
      (/^company profile/i.test(titleText) ? titleText : `Company Profile: ${titleText}`)

    const html =
      storedTemplate?.html ||
      buildWhitepaperEmailHtml({ recipientName, whitepaperTitle: titleText, downloadUrl })

    return sendMail({ to: recipientEmail, subject, html })
  },
}
