import { actions } from 'astro:actions'
import { createStore } from '@/shared/lib/create-store'
import type { InquiryPayload, InquiryState, SubmitResult } from '../model/inquiry.model'

export const inquiryStore = createStore<InquiryState>({
  isSubmitting: false,
})

export async function submitInquiry(payload: InquiryPayload): Promise<SubmitResult> {
  inquiryStore.setState({ isSubmitting: true })

  try {
    const { error } = await actions['submit-inquiry'](payload)

    return {
      errorMessage: error ? error.message || 'Pesan Anda belum terkirim. Silakan coba lagi.' : null,
    }
  } finally {
    inquiryStore.setState({ isSubmitting: false })
  }
}
