import { actions } from 'astro:actions'
import { createStore } from '@/shared/lib/create-store'
import type {
  ComproDocState,
  DownloadRequestPayload,
  DownloadSubmitResult,
} from '../model/compro-doc.model'

export const comproDocStore = createStore<ComproDocState>({
  isSubmitting: false,
})

export async function submitDownloadRequest(
  payload: DownloadRequestPayload,
): Promise<DownloadSubmitResult> {
  comproDocStore.setState({ isSubmitting: true })

  try {
    const { error } = await actions['submit-download'](payload)

    return {
      errorMessage: error
        ? error.message || 'Permintaan Anda belum bisa diproses. Silakan coba lagi.'
        : null,
    }
  } finally {
    comproDocStore.setState({ isSubmitting: false })
  }
}
