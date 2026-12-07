/** One key per form on the page, so the inline inquiry form and the dialog verify separately. */
export type RecaptchaFormKey = 'contact' | 'contact-section' | 'download'

export interface RecaptchaVerification {
  verificationToken: string
}

export interface RecaptchaState {
  verificationTokens: Record<RecaptchaFormKey, string>
}

export const RECAPTCHA_ENDPOINTS = {
  verify: '/api/v1/verify-recaptcha',
} as const
