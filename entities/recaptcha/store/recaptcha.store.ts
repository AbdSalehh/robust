import { actions } from 'astro:actions'
import { createStore } from '@/shared/lib/create-store'
import type { RecaptchaFormKey, RecaptchaState } from '../model/recaptcha.model'

export const recaptchaStore = createStore<RecaptchaState>({
  verificationTokens: { contact: '', 'contact-section': '', download: '' },
})

function setVerificationToken(formKey: RecaptchaFormKey, verificationToken: string): void {
  const { verificationTokens } = recaptchaStore.getState()

  recaptchaStore.setState({
    verificationTokens: { ...verificationTokens, [formKey]: verificationToken },
  })
}

export function clearRecaptchaVerification(formKey: RecaptchaFormKey): void {
  setVerificationToken(formKey, '')
}

/**
 * Exchanges the Google widget token for the backend's own verification token, which the forms submit.
 */
export async function verifyRecaptchaToken(
  formKey: RecaptchaFormKey,
  recaptchaToken: string | null,
): Promise<void> {
  if (!recaptchaToken) {
    clearRecaptchaVerification(formKey)

    return
  }

  const { data, error } = await actions['verify-recaptcha']({ recaptchaToken })

  setVerificationToken(formKey, error || !data ? '' : data.verificationToken)
}
