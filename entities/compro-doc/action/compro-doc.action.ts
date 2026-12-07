import { ActionError, defineAction } from 'astro:actions'
import { z } from 'zod'
import { checkRateLimit } from '@/shared/lib/rateLimiter'
import { createUrlDownloadToken } from '@/shared/lib/secureDownloadToken'
import { toActionError } from '@/shared/lib/action-error'
import { normalizeSlug } from '../lib/compro-doc-url'
import { comproDocService } from '../service/compro-doc.service'

const downloadRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().pipe(z.email()),
  company: z.string().trim().min(1).max(160),
  position: z.string().trim().min(1).max(120),
  whitepaperSlug: z.string().trim().min(1).max(160),
  verificationToken: z.string().min(1, { message: 'Verifikasi reCAPTCHA diperlukan.' }),
})

export const comproDocActions = {
  'submit-download': defineAction({
    accept: 'json',
    input: downloadRequestSchema,
    handler: async (input, context) => {
      const clientIp = context.clientAddress || 'unknown'
      const { allowed } = checkRateLimit(
        `download:${clientIp}:${input.email.toLowerCase()}`,
        3,
        10 * 60 * 1000,
      )

      if (!allowed) {
        throw new ActionError({
          code: 'TOO_MANY_REQUESTS',
          message: 'Terlalu banyak permintaan. Silakan coba lagi dalam 10 menit.',
        })
      }

      const slug = normalizeSlug(input.whitepaperSlug)

      try {
        await comproDocService.submitDownloadRequest(
          { ...input, whitepaperSlug: slug },
          context.clientAddress,
        )
      } catch (submitError) {
        throw toActionError(submitError, 'Permintaan unduhan belum bisa diproses.')
      }

      const { pdfUrl, documentTitle } = await comproDocService.getDocumentDetails(slug)

      if (!pdfUrl) {
        console.error('Company profile PDF not found for slug:', slug)

        throw new ActionError({
          code: 'NOT_FOUND',
          message: 'Brosur belum tersedia. Silakan hubungi tim kami.',
        })
      }

      const siteUrl = (import.meta.env.PUBLIC_SITE_URL ?? 'http://localhost:4321').replace(
        /\/$/,
        '',
      )
      const secureDownloadUrl = `${siteUrl}/compro/${slug}/download/${createUrlDownloadToken(pdfUrl)}`

      const emailResult = await comproDocService.sendDownloadEmail(
        input.email,
        input.fullName,
        documentTitle,
        secureDownloadUrl,
      )

      if (!emailResult.success) {
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Email belum terkirim. Silakan coba lagi sebentar lagi.',
        })
      }

      return { success: true }
    },
  }),
}
