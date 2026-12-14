/**
 * BWC and Astra Infra are quoted verbatim from robustapp.co.id. The ISTN quote comes from the
 * previous robustapp site draft (docs/robustapp Website v3.html).
 */

import type { Locale } from '@/shared/i18n'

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
    quote: 'Approval cukup satu kali klik, bahkan lewat mobile. Tidak perlu lagi ke sekretariat.',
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

/** Translations of the quotes above; the page marks them as translated. */
const testimonialsEn: Testimonial[] = [
  {
    ...testimonials[0],
    quote:
      'RobustApp takes a lot of administrative work off our hands. Data is compiled faster with less risk of error, and payroll components are calculated automatically, so our team no longer has to work them out by hand.',
    author: 'Human Capital Team',
    topic: 'Automatic payroll',
  },
  {
    ...testimonials[1],
    quote: 'Approval takes a single click, even on mobile. No more trips to the secretariat.',
    author: 'Secretariat Team',
    topic: 'A tidy workflow',
  },
  {
    ...testimonials[2],
    quote:
      "RobustApp has met PT Marga Mandala Sakti's finance needs well, making every process easier. It is more than an application: the RobustApp Support Center always offers the best solution, and doubts and questions are answered quickly.",
    author: 'Astra Infra Team',
    topic: 'Dependable support',
  },
]

export function getTestimonials(locale: Locale = 'id'): Testimonial[] {
  return locale === 'en' ? testimonialsEn : testimonials
}
