export interface InquiryPayload {
  fullName: string
  jobTitle: string
  company: string
  email: string
  phone: string
  industry: InquiryIndustry | ''
  companySize: InquiryCompanySize | ''
  solutions: InquirySolution[]
  currentSystem: string
  inquiry: string
  consent: boolean
  verificationToken: string
}

export interface InquiryState {
  isSubmitting: boolean
}

export interface SubmitResult {
  errorMessage: string | null
}

export const INQUIRY_ENDPOINTS = {
  submit: '/api/v1/inquiries',
} as const

export const INQUIRY_MESSAGE_MAX_LENGTH = 1000

/** The backend accepts exactly these labels (models.InquiryIndustries and friends in backend/core). */
export const INQUIRY_INDUSTRIES = [
  'Konstruksi & EPC',
  'Kontraktor & Engineering',
  'Distribusi',
  'Pendidikan',
  'F&B',
  'Manufaktur diskrit',
  'Lainnya',
] as const

export const INQUIRY_COMPANY_SIZES = [
  '1–50',
  '51–200',
  '201–500',
  '501–1.000',
  'Lebih dari 1.000',
] as const

export const INQUIRY_SOLUTIONS = [
  'Project-Based Solution',
  'Make-to-Order',
  'Distribusi',
  'Robust-AI',
  'Finance & Accounting',
  'Supply Chain Management',
  'Human Capital Management',
] as const

export type InquiryIndustry = (typeof INQUIRY_INDUSTRIES)[number]
export type InquiryCompanySize = (typeof INQUIRY_COMPANY_SIZES)[number]
export type InquirySolution = (typeof INQUIRY_SOLUTIONS)[number]

/** For the input's pattern attribute, which browsers compile with the v flag, hence the escapes. */
export const INQUIRY_PHONE_PATTERN = '[0-9+\\(\\)\\- ]{6,30}'

export const THANK_YOU_PATH = '/terima-kasih'
