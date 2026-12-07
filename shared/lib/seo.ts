/** The brand, the 2027 focus areas, the modules, and the Indonesian terms buyers search with. */
export const DEFAULT_SEO_KEYWORDS: string[] = [
  'robustapp',
  'Robust-AI',
  'sistem bisnis terintegrasi',
  'software bisnis Indonesia',
  'Project-Based Solution',
  'software manajemen proyek kontraktor',
  'biaya dan margin proyek',
  'make-to-order',
  'software manufaktur berbasis pesanan',
  'software distribusi',
  'manajemen stok multi gudang',
  'AI untuk perusahaan',
  'software akuntansi perusahaan',
  'PSAK',
  'e-Faktur',
  'aplikasi payroll',
  'PPh21',
  'BPJS',
  'software HRIS',
  'aplikasi absensi online',
  'sistem manajemen gudang',
  'multi entitas',
  'konsolidasi laporan keuangan',
  'Bangga Buatan Indonesia',
  'PT Haluan Rekadaya Konsultindo',
  'Penta Sinergi Grup',
]

export const DEFAULT_KNOWS_ABOUT: string[] = [
  'Enterprise Resource Planning',
  'Financial Accounting Software',
  'Supply Chain Management',
  'Warehouse Management',
  'Human Capital Management',
  'Payroll and Tax Compliance',
  'Manufacturing Planning and Costing',
  'Project Accounting',
  'Business Intelligence',
  'Artificial Intelligence for Business',
  'Mobile Workforce Applications',
  'Digital Transformation Consulting',
]

export function formatKeywords(keywords?: string | string[]): string {
  if (!keywords) return DEFAULT_SEO_KEYWORDS.join(', ')

  const pageKeywords = Array.isArray(keywords)
    ? keywords
    : keywords.split(',').map((keyword) => keyword.trim())

  return [...new Set([...pageKeywords, ...DEFAULT_SEO_KEYWORDS])].filter(Boolean).join(', ')
}
