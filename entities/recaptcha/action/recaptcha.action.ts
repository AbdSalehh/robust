import { defineAction } from 'astro:actions'
import { z } from 'zod'
import { toActionError } from '@/shared/lib/action-error'
import { recaptchaService } from '../service/recaptcha.service'

export const recaptchaActions = {
  'verify-recaptcha': defineAction({
    accept: 'json',
    input: z.object({
      recaptchaToken: z.string().min(1, { message: 'A reCAPTCHA token is required.' }),
    }),
    handler: async (input) => {
      try {
        return await recaptchaService.verify(input.recaptchaToken)
      } catch (verifyError) {
        throw toActionError(verifyError, 'reCAPTCHA expired or is invalid. Please verify again.')
      }
    },
  }),
}
