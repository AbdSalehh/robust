import { comproDocActions } from '@/entities/compro-doc/server'
import { inquiryActions } from '@/entities/inquiry/server'
import { recaptchaActions } from '@/entities/recaptcha/server'

export const server = {
  ...inquiryActions,
  ...recaptchaActions,
  ...comproDocActions,
}
