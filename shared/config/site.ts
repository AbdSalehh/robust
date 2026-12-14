/** The site is robustapp's product site; HRK is the company that builds it (About page, footer, legal). */
import type { Localized } from '@/shared/i18n'

export const brand = {
  name: 'robustapp',
  tagline: 'Sistem Bisnis Terintegrasi',
  description:
    'Satu catatan terintegrasi untuk keuangan, rantai pasok, SDM, proyek, dan produksi. Dibangun di Indonesia, sesuai regulasi lokal, didukung tim yang dekat dengan Anda.',
} as const

export const brandCopy: Localized<{ tagline: string; description: string }> = {
  id: { tagline: brand.tagline, description: brand.description },
  en: {
    tagline: 'Integrated Business System',
    description:
      'One integrated record for finance, supply chain, HR, projects, and production. Built in Indonesia, compliant with local regulation, backed by a team close to you.',
  },
}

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

export const companyDescription: Localized<string> = {
  id: company.description,
  en: 'PT Haluan Rekadaya Konsultindo (HRK) builds robustapp, an integrated business system for Indonesian companies. Part of Penta Sinergi Grup.',
}

const WHATSAPP_NUMBER = '62215204873'

export const contact = {
  addressLines: ['Mega Plaza Lt. 3A', 'Jl. H.R. Rasuna Said Kav. C-3', 'Jakarta 12920'],
  phone: '+62 21 520 4873',
  phoneHref: 'tel:+62215204873',
  whatsappDisplay: '+62 21 520 4873',
  fax: '+62 21 520 4874',
  email: 'marketing@haluancorp.com',
  businessHours: 'Senin sampai Jumat, 08.30 sampai 17.00 WIB',
  businessHoursEn: 'Monday to Friday, 08:30 to 17:00 WIB (UTC+7)',
  mapsUrl: 'https://maps.google.com/?q=Mega+Plaza+Jl.+H.R.+Rasuna+Said+Kav.+C-3+Jakarta',
} as const

export const DEFAULT_WHATSAPP_MESSAGE =
  'Halo tim robustapp, saya ingin konsultasi tentang kebutuhan sistem di perusahaan saya.'

export const DEFAULT_WHATSAPP_MESSAGE_EN =
  "Hello robustapp team, I'd like to discuss my company's system needs."

export function businessHours(locale: 'id' | 'en'): string {
  return locale === 'en' ? contact.businessHoursEn : contact.businessHours
}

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
  label: Localized<string>
  href: string
}

export const socialLinks: SocialLink[] = [
  {
    platform: 'linkedin',
    label: { id: 'Haluancorp di LinkedIn', en: 'Haluancorp on LinkedIn' },
    href: 'https://www.linkedin.com/company/haluancorp/home/',
  },
  {
    platform: 'instagram',
    label: { id: 'Haluancorp di Instagram', en: 'Haluancorp on Instagram' },
    href: 'https://www.instagram.com/haluancorp.id/',
  },
  {
    platform: 'facebook',
    label: { id: 'Haluan Rekadaya Konsultindo di Facebook', en: 'Haluan Rekadaya Konsultindo on Facebook' },
    href: 'https://web.facebook.com/p/Haluan-Rekadaya-Konsultindo-100020302332382/?_rdc=1&_rdr#',
  },
]

export interface NavLink {
  label: string
  href: string
  line?: string
}

/** "Apa yang sedang Anda kelola?": the four ways in by need, used by the header and the home page. */
export const solutionLinks: Localized<NavLink[]> = {
  id: [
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
  ],
  en: [
    {
      label: 'Project-Based Solution',
      href: '/project-based-solution',
      line: 'Track every rupiah from tender to invoice.',
    },
    {
      label: 'Make-to-Order',
      href: '/make-to-order',
      line: 'From quotation to delivery, without losing track.',
    },
    {
      label: 'Distribution',
      href: '/distribusi',
      line: 'Stock moves fast, receivables stay under control in one flow.',
    },
    {
      label: 'Robust-AI',
      href: '/robust-ai',
      line: "AI for organizations, answering from your company's own data and documents.",
    },
  ],
}

export const moduleLinks: Localized<NavLink[]> = {
  id: [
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
  ],
  en: [
    {
      label: 'Finance & Accounting',
      href: '/modul/keuangan-akuntansi',
      line: 'Real-time posting to the general ledger, compliant with PSAK and Indonesian tax.',
    },
    {
      label: 'Supply Chain',
      href: '/modul/rantai-pasok',
      line: 'Purchasing, inventory, and warehouses in one traceable flow.',
    },
    {
      label: 'Human Capital',
      href: '/modul/sdm',
      line: 'From attendance to payroll, PPh 21 and BPJS, automated and compliant.',
    },
    {
      label: 'Manufacturing',
      href: '/modul/manufaktur',
      line: 'Work orders, material requirements, and production costs recorded clearly.',
    },
  ],
}

export const primaryNavLinks: Localized<NavLink[]> = {
  id: [
    { label: 'Mengapa robustapp', href: '/mengapa-robustapp' },
    { label: 'Pelanggan', href: '/pelanggan' },
    { label: 'Support', href: '/support' },
    { label: 'Kabar Robust', href: '/kabar-robust' },
    { label: 'Tentang Kami', href: '/tentang-kami' },
  ],
  en: [
    { label: 'Why robustapp', href: '/mengapa-robustapp' },
    { label: 'Customers', href: '/pelanggan' },
    { label: 'Support', href: '/support' },
    { label: 'Robust News', href: '/kabar-robust' },
    { label: 'About Us', href: '/tentang-kami' },
  ],
}

/** Grouped under "Perusahaan" in the desktop header so the top bar stays short. */
export const companyLinks: Localized<NavLink[]> = {
  id: [
    {
      label: 'Tentang Kami',
      href: '/tentang-kami',
      line: 'robustapp dan PT Haluan Rekadaya Konsultindo.',
    },
    { label: 'Support', href: '/support', line: 'Bantuan setelah go-live dan kanal kontak.' },
  ],
  en: [
    {
      label: 'About Us',
      href: '/tentang-kami',
      line: 'robustapp and PT Haluan Rekadaya Konsultindo.',
    },
    { label: 'Support', href: '/support', line: 'Help after go-live and contact channels.' },
  ],
}

export const legalLinks: Localized<NavLink[]> = {
  id: [{ label: 'Kebijakan Privasi', href: '/kebijakan-privasi' }],
  en: [{ label: 'Privacy Policy', href: '/kebijakan-privasi' }],
}

export const COMPANY_PROFILE_SLUG = 'hrk'
