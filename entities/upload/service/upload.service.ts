import { Readable } from 'node:stream'
import { httpClient } from '@/shared/api'
import {
  FORWARDED_RESPONSE_HEADERS,
  UPLOAD_ENDPOINTS,
  type UploadResponse,
} from '../model/upload.model'

const NULL_BODY_STATUSES = [204, 304]

export const uploadService = {
  /** Streams a stored file from the backend; any status is returned so the caller can map it. */
  fetchFile: async (
    key: string,
    method: 'GET' | 'HEAD',
    requestHeaders: Record<string, string>,
  ): Promise<UploadResponse> => {
    const response = await httpClient.request<Readable>({
      url: UPLOAD_ENDPOINTS.file(key),
      method,
      headers: requestHeaders,
      responseType: 'stream',
      validateStatus: () => true,
    })

    const headers = new Headers()

    for (const headerName of FORWARDED_RESPONSE_HEADERS) {
      const headerValue = response.headers[headerName]

      if (headerValue) headers.set(headerName, String(headerValue))
    }

    const hasNoBody = method === 'HEAD' || NULL_BODY_STATUSES.includes(response.status)

    if (hasNoBody) response.data?.destroy()

    const body =
      hasNoBody || !response.data
        ? null
        : (Readable.toWeb(response.data) as unknown as ReadableStream)

    return { status: response.status, headers, body }
  },
}
