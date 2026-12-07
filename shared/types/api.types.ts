export interface ApiResponse<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

export interface PaginationMetadata {
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  success: boolean
  statusCode: number
  message: string
  data: T[]
  metadata: PaginationMetadata
}
