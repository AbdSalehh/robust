import { httpClient } from '@/shared/api'
import type { ApiResponse } from '@/shared/types'
import { RECAPTCHA_ENDPOINTS, type RecaptchaVerification } from '../model/recaptcha.model'

export const recaptchaService = {
  verify: async (recaptchaToken: string): Promise<RecaptchaVerification> => {
    const { data: response } = await httpClient.post<ApiResponse<RecaptchaVerification>>(
      RECAPTCHA_ENDPOINTS.verify,
      { recaptchaToken },
    )

    return response.data
  },
}
