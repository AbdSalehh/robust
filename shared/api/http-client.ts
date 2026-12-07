import axios from 'axios'

const getApiBaseUrl = (): string => {
  if (typeof process !== 'undefined' && process.env?.API_URL) {
    return process.env.API_URL
  }

  return import.meta.env.API_URL || 'http://localhost:8080'
}

const getBackendApiKey = (): string => {
  if (typeof process !== 'undefined' && process.env?.BACKEND_API_KEY) {
    return process.env.BACKEND_API_KEY
  }

  return import.meta.env.BACKEND_API_KEY || ''
}

export const apiBaseUrl = getApiBaseUrl().replace(/\/+$/, '')

/**
 * Backend instance. Server-side only (frontmatter, endpoints, actions), never from browser scripts.
 */
export const httpClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': getBackendApiKey(),
  },
  timeout: 30000,
})

/**
 * For third-party URLs (RSS feed, stored PDF files): no base URL, so the backend API key never leaves.
 */
export const externalHttpClient = axios.create({
  timeout: 30000,
})
