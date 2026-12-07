/** Logos from HRK's deck. Clients whose sector is not evident have no category and appear under "Semua" only. */

export type ClientCategory =
  | 'Perkebunan'
  | 'Manufaktur'
  | 'Energi'
  | 'Dana pensiun'
  | 'Infrastruktur'
  | 'F&B'
  | 'Pendidikan'
  | 'Konstruksi & engineering'

export interface Client {
  name: string
  logo: string
  category?: ClientCategory
}

const clientLogo = (slug: string) => `/images/hrk/clients/${slug}.webp`

export const clients: Client[] = [
  {
    name: 'PT Bakrie Sumatera Plantations Tbk',
    logo: clientLogo('bakrie-sumatera-plantations'),
    category: 'Perkebunan',
  },
  {
    name: 'Dana Pensiun Pertamina',
    logo: clientLogo('dana-pensiun-pertamina'),
    category: 'Dana pensiun',
  },
  {
    name: 'PT Astra Agro Lestari Tbk',
    logo: clientLogo('astra-agro-lestari'),
    category: 'Perkebunan',
  },
  {
    name: 'PT Kawasaki Motor Indonesia',
    logo: clientLogo('kawasaki-motor-indonesia'),
    category: 'Manufaktur',
  },
  {
    name: 'PT Berkah Wong Cilik (Hachi Group)',
    logo: clientLogo('berkah-wong-cilik'),
    category: 'F&B',
  },
  {
    name: 'PT Marga Mandalasakti (Astra Infra)',
    logo: clientLogo('marga-mandalasakti'),
    category: 'Infrastruktur',
  },
  { name: 'PT Nusa Mandiri Utama', logo: clientLogo('nusa-mandiri-utama') },
  { name: 'PT Tatarasa Primatama', logo: clientLogo('tatarasa-primatama') },
  { name: 'Star Energy (KAKAP), Ltd', logo: clientLogo('star-energy-kakap'), category: 'Energi' },
  {
    name: 'PT Voith Paper Rolls Indonesia',
    logo: clientLogo('voith-paper-rolls'),
    category: 'Manufaktur',
  },
  {
    name: 'PT Gunung Madu Plantations',
    logo: clientLogo('gunung-madu-plantations'),
    category: 'Perkebunan',
  },
  {
    name: 'PT Zuiko Machinery Indonesia',
    logo: clientLogo('zuiko-machinery'),
    category: 'Manufaktur',
  },
  { name: 'PT Garda Tawang Reksa Indonesia', logo: clientLogo('garda-tawang-reksa') },
  { name: 'PT Citrathirza Astarijaya', logo: clientLogo('citrathirza-astarijaya') },
  { name: 'PT MOL Indonesia', logo: clientLogo('mol-indonesia') },
  {
    name: 'PT Sarku Enjinering Utama',
    logo: clientLogo('sarku-enjinering-utama'),
    category: 'Konstruksi & engineering',
  },
  {
    name: 'Institut Sains dan Teknologi Nasional',
    logo: clientLogo('istn'),
    category: 'Pendidikan',
  },
  { name: 'PT Teknologi Kreasindo Prima', logo: clientLogo('teknologi-kreasindo-prima') },
]

/** Filter labels in the order they appear, limited to categories that have at least one client. */
export const clientCategories: ClientCategory[] = [
  'Perkebunan',
  'Manufaktur',
  'Infrastruktur',
  'Energi',
  'Konstruksi & engineering',
  'F&B',
  'Pendidikan',
  'Dana pensiun',
].filter((category) => clients.some((client) => client.category === category)) as ClientCategory[]
