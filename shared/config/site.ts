/** The site is robustapp's product site; HRK is the company that builds it (About page, footer, legal). */

export const brand = {
  name: 'robustapp',
  tagline: 'Sistem Bisnis Terintegrasi',
  description:
    'Satu catatan terintegrasi untuk keuangan, rantai pasok, SDM, proyek, dan produksi. Dibangun di Indonesia, sesuai regulasi lokal, didukung tim yang dekat dengan Anda.',
} as const

export const company = {
  legalName: 'PT Haluan Rekadaya Konsultindo',
  shortName: 'Haluan Rekadaya',
  brandName: 'Haluancorp',
  abbreviation: 'HRK',
  parentGroup: 'Penta Sinergi Grup',
  establishedYear: 2017,
  description:
    'PT Haluan Rekadaya Konsultindo (HRK) mengembangkan robustapp, sistem bisnis terintegrasi untuk perusahaan Indonesia. Bagian dari Penta Sinergi Grup.',
} as const

const WHATSAPP_NUMBER = '62215204873'

export const contact = {
  addressLines: ['Mega Plaza Lt. 3A', 'Jl. H.R. Rasuna Said Kav. C-3', 'Jakarta 12920'],
  phone: '+62 21 520 4873',
  phoneHref: 'tel:+62215204873',
  whatsappDisplay: '+62 21 520 4873',
  fax: '+62 21 520 4874',
  email: 'marketing@haluancorp.com',
  businessHours: 'Senin sampai Jumat, 08.30 sampai 17.00 WIB',
  mapsUrl: 'https://maps.google.com/?q=Mega+Plaza+Jl.+H.R.+Rasuna+Said+Kav.+C-3+Jakarta',
} as const

export const DEFAULT_WHATSAPP_MESSAGE =
  'Halo tim robustapp, saya ingin konsultasi tentang kebutuhan sistem di perusahaan saya.'

/** Click-to-chat with a prefilled message; each page can pass its own topic. */
export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEMO_PATH = '/kontak'

/**
 * Set on the GitHub Pages preview build: there is no server, so the demo form hands off to WhatsApp
 * instead of the backend, and pages are kept out of search results.
 */
export const IS_STATIC_PREVIEW = import.meta.env.PUBLIC_STATIC_PREVIEW === 'true'

export const externalLinks = {
  robustAiTrial: 'https://robust-ai.robustcloud.co.id/',
  pentaSinergi: 'https://www.pentasinergi.com/',
} as const

export type SocialPlatform = 'instagram' | 'linkedin' | 'facebook'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  href: string
}

export const socialLinks: SocialLink[] = [
  {
    platform: 'linkedin',
    label: 'Haluancorp di LinkedIn',
    href: 'https://www.linkedin.com/company/haluancorp/home/',
  },
  {
    platform: 'instagram',
    label: 'Haluancorp di Instagram',
    href: 'https://www.instagram.com/haluancorp.id/',
  },
  {
    platform: 'facebook',
    label: 'Haluan Rekadaya Konsultindo di Facebook',
    href: 'https://web.facebook.com/p/Haluan-Rekadaya-Konsultindo-100020302332382/?_rdc=1&_rdr#',
  },
]

export interface NavLink {
  label: string
  href: string
  line?: string
}

/** "Apa yang sedang Anda kelola?": the four ways in by need, used by the header and the home page. */
export const solutionLinks: NavLink[] = [
  {
    label: 'Project-Based Solution',
    href: '/project-based-solution',
    line: 'Lacak setiap rupiah dari tender sampai penagihan.',
  },
  {
    label: 'Make-to-Order',
    href: '/make-to-order',
    line: 'Dari penawaran ke pengiriman, tanpa kehilangan jejak.',
  },
  {
    label: 'Distribusi',
    href: '/distribusi',
    line: 'Stok bergerak cepat, piutang tetap terkendali dalam satu alur.',
  },
  {
    label: 'Robust-AI',
    href: '/robust-ai',
    line: 'AI untuk organisasi, menjawab dari data dan dokumen perusahaan Anda sendiri.',
  },
]

export const moduleLinks: NavLink[] = [
  {
    label: 'Keuangan & Akuntansi',
    href: '/modul/keuangan-akuntansi',
    line: 'Posting real-time ke buku besar, sesuai PSAK dan perpajakan Indonesia.',
  },
  {
    label: 'Rantai Pasok',
    href: '/modul/rantai-pasok',
    line: 'Pembelian, persediaan, dan gudang dalam satu alur yang bisa ditelusuri.',
  },
  {
    label: 'SDM',
    href: '/modul/sdm',
    line: 'Dari absensi hingga payroll, PPh21, dan BPJS, otomatis dan patuh regulasi.',
  },
  {
    label: 'Manufaktur',
    href: '/modul/manufaktur',
    line: 'Perintah kerja, kebutuhan material, dan biaya produksi yang tercatat jelas.',
  },
]

export const primaryNavLinks: NavLink[] = [
  { label: 'Mengapa robustapp', href: '/mengapa-robustapp' },
  { label: 'Pelanggan', href: '/pelanggan' },
  { label: 'Support', href: '/support' },
  { label: 'Kabar Robust', href: '/kabar-robust' },
  { label: 'Tentang Kami', href: '/tentang-kami' },
]

/** Grouped under "Perusahaan" in the desktop header so the top bar stays short. */
export const companyLinks: NavLink[] = [
  {
    label: 'Tentang Kami',
    href: '/tentang-kami',
    line: 'robustapp dan PT Haluan Rekadaya Konsultindo.',
  },
  { label: 'Support', href: '/support', line: 'Bantuan setelah go-live dan kanal kontak.' },
]

export const legalLinks: NavLink[] = [{ label: 'Kebijakan Privasi', href: '/kebijakan-privasi' }]

export const COMPANY_PROFILE_SLUG = 'hrk'
