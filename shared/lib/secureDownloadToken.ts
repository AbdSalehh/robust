import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'

interface DownloadTokenPayload {
  whitepaperSlug: string
  expiresAt: number
}

interface UrlDownloadTokenPayload {
  pdfUrl: string
  expiresAt: number
}

const getEncryptionKey = () => {
  const secret = import.meta.env.DOWNLOAD_TOKEN_SECRET

  if (!secret || secret.length < 32) {
    throw new Error('DOWNLOAD_TOKEN_SECRET must contain at least 32 characters')
  }

  return createHash('sha256').update(secret).digest()
}

export const createDownloadToken = (whitepaperSlug: string): string => {
  const initializationVector = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', getEncryptionKey(), initializationVector)

  const payload: DownloadTokenPayload = {
    whitepaperSlug,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  }

  const encryptedPayload = Buffer.concat([
    cipher.update(JSON.stringify(payload), 'utf8'),
    cipher.final(),
  ])

  const authenticationTag = cipher.getAuthTag()

  return Buffer.concat([initializationVector, authenticationTag, encryptedPayload]).toString(
    'base64url',
  )
}

export const decryptDownloadToken = (downloadToken: string): DownloadTokenPayload | null => {
  const tokenBuffer = Buffer.from(downloadToken, 'base64url')

  if (tokenBuffer.length <= 28) {
    return null
  }

  try {
    const initializationVector = tokenBuffer.subarray(0, 12)
    const authenticationTag = tokenBuffer.subarray(12, 28)
    const encryptedPayload = tokenBuffer.subarray(28)
    const decipher = createDecipheriv('aes-256-gcm', getEncryptionKey(), initializationVector)

    decipher.setAuthTag(authenticationTag)

    const payload = JSON.parse(
      Buffer.concat([decipher.update(encryptedPayload), decipher.final()]).toString('utf8'),
    ) as DownloadTokenPayload

    if (!payload.whitepaperSlug || payload.expiresAt < Date.now()) {
      return null
    }

    return payload
  } catch {
    return null
  }
}

export const createUrlDownloadToken = (pdfUrl: string): string => {
  const initializationVector = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', getEncryptionKey(), initializationVector)

  const payload: UrlDownloadTokenPayload = {
    pdfUrl,
    expiresAt: Date.now() + 48 * 60 * 60 * 1000,
  }

  const encryptedPayload = Buffer.concat([
    cipher.update(JSON.stringify(payload), 'utf8'),
    cipher.final(),
  ])

  const authenticationTag = cipher.getAuthTag()

  return Buffer.concat([initializationVector, authenticationTag, encryptedPayload]).toString(
    'base64url',
  )
}

export const decryptUrlDownloadToken = (downloadToken: string): UrlDownloadTokenPayload | null => {
  const tokenBuffer = Buffer.from(downloadToken, 'base64url')

  if (tokenBuffer.length <= 28) {
    return null
  }

  try {
    const initializationVector = tokenBuffer.subarray(0, 12)
    const authenticationTag = tokenBuffer.subarray(12, 28)
    const encryptedPayload = tokenBuffer.subarray(28)
    const decipher = createDecipheriv('aes-256-gcm', getEncryptionKey(), initializationVector)

    decipher.setAuthTag(authenticationTag)

    const payload = JSON.parse(
      Buffer.concat([decipher.update(encryptedPayload), decipher.final()]).toString('utf8'),
    ) as UrlDownloadTokenPayload

    if (!payload.pdfUrl || payload.expiresAt < Date.now()) {
      return null
    }

    return payload
  } catch {
    return null
  }
}
