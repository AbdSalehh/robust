import { ActionError } from 'astro:actions'
import { isAxiosError } from 'axios'

export function toActionError(error: unknown, fallbackMessage: string): ActionError {
  if (error instanceof ActionError) return error

  const isRateLimited = isAxiosError(error) && error.response?.status === 429
  const message = isAxiosError<{ message?: string }>(error)
    ? (error.response?.data?.message ?? fallbackMessage)
    : fallbackMessage

  return new ActionError({ code: isRateLimited ? 'TOO_MANY_REQUESTS' : 'BAD_REQUEST', message })
}
