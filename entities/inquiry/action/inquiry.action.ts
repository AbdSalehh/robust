import { ActionError, defineAction } from 'astro:actions'
import { z } from 'zod'
import { checkRateLimit } from '@/shared/lib/rateLimiter'
import { toActionError } from '@/shared/lib/action-error'
import {
  INQUIRY_COMPANY_SIZES,
  INQUIRY_INDUSTRIES,
  INQUIRY_MESSAGE_MAX_LENGTH,
  INQUIRY_SOLUTIONS,
} from '../model/inquiry.model'
import { inquiryService } from '../service/inquiry.service'

const optionalText = (maximum: number, message: string) =>
  z.string().trim().max(maximum, { message })

/** Mirrors the backend rules so most mistakes are caught before the request leaves the server. */
const inquirySchema = z.object({
  fullName: z.string().trim().min(2, { message: 'Nama harus 2 sampai 120 karakter.' }).max(120),
  jobTitle: optionalText(120, 'Jabatan maksimal 120 karakter.'),
  company: z
    .string()
    .trim()
    .min(1, { message: 'Nama perusahaan wajib diisi.' })
    .max(160, { message: 'Nama perusahaan maksimal 160 karakter.' }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ message: 'Alamat email tidak valid.' })),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-. ]{6,30}$/, { message: 'Nomor WhatsApp tidak valid.' })
    .refine((value) => value.replace(/\D/g, '').length >= 6, {
      message: 'Nomor WhatsApp tidak valid.',
    }),
  industry: z.union([z.enum(INQUIRY_INDUSTRIES), z.literal('')], {
    message: 'Pilih industri dari daftar.',
  }),
  companySize: z.union([z.enum(INQUIRY_COMPANY_SIZES), z.literal('')], {
    message: 'Pilih jumlah karyawan dari daftar.',
  }),
  solutions: z.array(z.enum(INQUIRY_SOLUTIONS, { message: 'Pilihan solusi tidak dikenal.' })),
  currentSystem: optionalText(160, 'Sistem saat ini maksimal 160 karakter.'),
  inquiry: optionalText(INQUIRY_MESSAGE_MAX_LENGTH, 'Pesan terlalu panjang.'),
  consent: z.boolean().refine((value) => value, {
    message: 'Mohon setujui Kebijakan Privasi untuk melanjutkan.',
  }),
  verificationToken: z.string().min(1, { message: 'Verifikasi reCAPTCHA diperlukan.' }),
})

export const inquiryActions = {
  'submit-inquiry': defineAction({
    accept: 'json',
    input: inquirySchema,
    handler: async (input, context) => {
      const clientIp = context.clientAddress || 'unknown'
      const { allowed } = checkRateLimit(
        `inquiry:${clientIp}:${input.email.toLowerCase()}`,
        1,
        5 * 60 * 1000,
      )

      if (!allowed) {
        throw new ActionError({
          code: 'TOO_MANY_REQUESTS',
          message: 'Terlalu banyak permintaan. Silakan coba lagi dalam 5 menit.',
        })
      }

      try {
        await inquiryService.submit(input, context.clientAddress)
      } catch (submitError) {
        throw toActionError(submitError, 'Pesan Anda belum terkirim. Silakan coba lagi.')
      }

      const emailResult = await inquiryService.sendThankYouEmail(input.email, input.fullName)

      if (!emailResult.success) {
        console.warn('Inquiry thank-you email note:', emailResult.message)
      }

      return { success: true }
    },
  }),
}
