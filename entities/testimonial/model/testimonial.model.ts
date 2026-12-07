/**
 * BWC and Astra Infra are quoted verbatim from robustapp.co.id. The ISTN quote comes from the
 * previous robustapp site draft (docs/robustapp Website v3.html).
 */

export interface Testimonial {
  quote: string
  author: string
  organization: string
  topic: string
  logo: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'RobustApp sangat membantu banyak tugas administrasi. Rekap data lebih cepat dan meminimalisir risiko kesalahan, bisa otomatis mengkalkulasi komponen payroll, sehingga tim kami tidak perlu lagi menghitung secara manual.',
    author: 'Tim Human Capital',
    organization: 'PT Berkah Wong Cilik (Hachi Group)',
    topic: 'Payroll otomatis',
    logo: '/images/hrk/testimonials/bwc.webp',
  },
  {
    quote:
      'Approval cukup satu kali klik, bahkan lewat mobile. Tidak perlu lagi ke sekretariat.',
    author: 'Tim Sekretariat',
    organization: 'Institut Sains dan Teknologi Nasional (ISTN)',
    topic: 'Alur yang tertata rapi',
    logo: '/images/hrk/testimonials/istn.webp',
  },
  {
    quote:
      'RobustApp telah mengakomodir dengan baik kebutuhan finance PT Marga Mandala Sakti sehingga semua proses menjadi lebih mudah. Bukan hanya aplikasi, namun Support Center dari RobustApp selalu memberikan solusi terbaik; keraguan dan pertanyaan langsung terjawab dengan cepat.',
    author: 'Tim Astra Infra',
    organization: 'PT Marga Mandalasakti',
    topic: 'Support yang handal',
    logo: '/images/hrk/testimonials/astra-infra.webp',
  },
]
