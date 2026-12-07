import { httpClient } from '@/shared/api'
import { resolveEmailTemplate } from '@/shared/lib/email-template.resolver'
import { sendMail, type EmailResult } from '@/shared/lib/mailer'
import { brand } from '@/shared/config/site'
import type { ApiResponse } from '@/shared/types'
import { buildInquiryThankYouEmailHtml } from '../lib/inquiry-thankyou-email.template'
import { INQUIRY_ENDPOINTS, type InquiryPayload } from '../model/inquiry.model'

export const inquiryService = {
  /** The visitor's IP is forwarded so the backend rate limit counts visitors, not this server. */
  submit: async (payload: InquiryPayload, clientAddress: string): Promise<void> => {
    await httpClient.post<ApiResponse<null>>(INQUIRY_ENDPOINTS.submit, payload, {
      headers: { 'X-Forwarded-For': clientAddress },
    })
  },

  sendThankYouEmail: async (
    recipientEmail: string,
    recipientName: string,
  ): Promise<EmailResult> => {
    const storedTemplate = await resolveEmailTemplate('inquiry_thankyou', { recipientName })
    const html = storedTemplate?.html || buildInquiryThankYouEmailHtml({ recipientName })
    const subject = storedTemplate?.subject || `Terima kasih telah menghubungi tim ${brand.name}`

    return sendMail({ to: recipientEmail, subject, html })
  },
}
