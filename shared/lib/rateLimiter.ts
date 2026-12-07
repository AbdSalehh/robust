interface RateLimitRecord {
  timestamps: number[]
}

const rateLimitStore = new Map<string, RateLimitRecord>()

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const record = rateLimitStore.get(key) || { timestamps: [] }

  record.timestamps = record.timestamps.filter((timestamp) => now - timestamp < windowMs)

  if (record.timestamps.length >= maxRequests) {
    const oldestTimestamp = record.timestamps[0]
    const retryAfterSeconds = Math.ceil((oldestTimestamp + windowMs - now) / 1000)

    return { allowed: false, retryAfterSeconds }
  }

  record.timestamps.push(now)
  rateLimitStore.set(key, record)

  return { allowed: true, retryAfterSeconds: 0 }
}
