/** Backend upload keys look like "{type}/{random}.{ext}", for example cover/3f9a.jpg. */
export const SAFE_UPLOAD_KEY = /^[A-Za-z0-9][A-Za-z0-9._-]*(\/[A-Za-z0-9._-]+)*$/

export const FORWARDED_REQUEST_HEADERS = ['range', 'if-none-match', 'if-modified-since']

export const FORWARDED_RESPONSE_HEADERS = [
  'content-type',
  'content-length',
  'content-range',
  'accept-ranges',
  'etag',
  'last-modified',
]

export const UPLOAD_ENDPOINTS = {
  file: (key: string) => `/api/v1/uploads/${key}`,
} as const

export interface UploadResponse {
  status: number
  headers: Headers
  body: ReadableStream | null
}
