import type { Locale } from '@/shared/i18n'

export interface SolutionStep {
  title: string
  description: string
}

export interface Solution {
  name: string
  whatsappMessage: string
  /** The record every step feeds; the photo card in the middle of the flow map. */
  hub: SolutionStep
  steps: SolutionStep[]
  outcomes: string[]
}

export const projectBasedSolution: Solution = {
  name: 'Project-Based Solution',
  whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang Project-Based Solution.',
  hub: {
    title: 'Kode proyek',
    description:
      'Setiap pembelian, jam kerja, dan termin membawa kode proyek, jadi margin terbaca selagi proyek berjalan.',
  },
  steps: [
    {
      title: 'Tender & RAB',
      description: 'Susun RAB dan penawaran dari data biaya riil proyek-proyek sebelumnya.',
    },
    {
      title: 'Anggaran',
      description: 'Anggaran dikunci per WBS. Setiap pengeluaran dicek dulu sebelum jalan.',
    },
    {
      title: 'Pengadaan',
      description: 'Permintaan pembelian langsung menempel ke proyek dan pos anggarannya.',
    },
    {
      title: 'Progres',
      description: 'Progres fisik dan biaya aktual dibandingkan dengan rencana, kapan saja.',
    },
    {
      title: 'Penagihan',
      description:
        'Termin ditagih berdasarkan progres yang sudah divalidasi, lengkap dengan dokumen pendukung.',
    },
    {
      title: 'Penutupan',
      description: 'Laba-rugi per proyek langsung tersedia, tanpa rekonsiliasi berminggu-minggu.',
    },
  ],
  outcomes: [
    'Deviasi anggaran ketahuan sejak awal, bukan di akhir proyek.',
    'Posisi margin tiap proyek bisa dicek kapan pun direksi bertanya.',
    'Termin cair lebih cepat karena progres dan dokumennya sudah satu jalur.',
    'Jejak audit lengkap, siap saat auditor, owner, atau investor bertanya.',
  ],
}

export const makeToOrder: Solution = {
  name: 'Make-to-Order',
  whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang solusi Make-to-Order.',
  hub: {
    title: 'Nomor pesanan',
    description:
      'Material, jam kerja, dan biaya menempel ke satu nomor pesanan, dari penawaran sampai tagihan.',
  },
  steps: [
    {
      title: 'Penawaran',
      description: 'Harga dihitung dari BOM dan biaya riil, penawaran keluar lebih cepat.',
    },
    {
      title: 'Sales order',
      description: 'Penawaran yang disetujui langsung jadi sales order, tanpa input ulang.',
    },
    {
      title: 'BOM & material',
      description: 'Kebutuhan material dihitung per order dan dicek ke stok yang ada.',
    },
    {
      title: 'Perintah kerja',
      description: 'Perintah kerja terbit, progres tiap tahap bisa dipantau.',
    },
    {
      title: 'Pengiriman & tagihan',
      description: 'Barang dikirim, invoice terbit, HPP riil per order langsung tercatat.',
    },
  ],
  outcomes: [
    'Status setiap order bisa dijawab saat itu juga, tanpa menelepon pabrik.',
    'HPP riil per order jadi pijakan kuat untuk menentukan harga berikutnya.',
    'Material dibeli sesuai kebutuhan order, bukan perkiraan.',
  ],
}

export const distribution: Solution = {
  name: 'Distribusi',
  whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang robustapp untuk Distribusi.',
  hub: {
    title: 'Stok & piutang',
    description:
      'Setiap pembelian, penjualan, dan pengiriman langsung menggerakkan stok dan piutang, real-time.',
  },
  steps: [
    {
      title: 'Pembelian',
      description: 'PO ke principal berdasarkan stok minimum dan pola penjualan.',
    },
    {
      title: 'Penerimaan & gudang',
      description: 'Barang masuk tercatat per lokasi, batch, dan tanggal kedaluwarsa.',
    },
    {
      title: 'Penjualan',
      description: 'Sales order langsung mengecek stok dan limit kredit pelanggan.',
    },
    {
      title: 'Pengiriman',
      description: 'Surat jalan dan pengiriman langsung mengurangi stok.',
    },
    {
      title: 'Piutang & penagihan',
      description: 'Umur piutang terpantau, penagihan terjadwal, kas tercatat otomatis.',
    },
  ],
  outcomes: [
    'Stok di sistem sama dengan stok di rak, di semua gudang.',
    'Limit kredit dijaga sebelum barang keluar, bukan sesudahnya.',
    'Laba per produk, per pelanggan, dan per wilayah tanpa olah data tambahan.',
  ],
}

const projectBasedSolutionEn: Solution = {
  name: 'Project-Based Solution',
  whatsappMessage: 'Hello robustapp team, I would like to know more about Project-Based Solution.',
  hub: {
    title: 'Project code',
    description:
      'Every purchase, labour hour, and progress claim carries the project code, so the margin is readable while the project runs.',
  },
  steps: [
    {
      title: 'Tender & cost estimate',
      description: 'Build cost estimates and bids from the actual costs of past projects.',
    },
    {
      title: 'Budget',
      description: 'Budgets are locked per WBS. Every expense is checked before it goes ahead.',
    },
    {
      title: 'Procurement',
      description: 'Purchase requests are tied directly to the project and its budget line.',
    },
    {
      title: 'Progress',
      description: 'Physical progress and actual costs compared with the plan, at any time.',
    },
    {
      title: 'Billing',
      description:
        'Progress claims are billed on validated progress, with supporting documents attached.',
    },
    {
      title: 'Close-out',
      description: 'Profit and loss per project is ready at once, without weeks of reconciliation.',
    },
  ],
  outcomes: [
    'Budget deviations surface early, not at the end of the project.',
    "Each project's margin can be checked whenever the board asks.",
    'Progress claims are paid sooner because progress and documents follow one path.',
    'A complete audit trail, ready when auditors, owners, or investors ask.',
  ],
}

const makeToOrderEn: Solution = {
  name: 'Make-to-Order',
  whatsappMessage:
    'Hello robustapp team, I would like to know more about the Make-to-Order solution.',
  hub: {
    title: 'Order number',
    description:
      'Materials, labour hours, and cost stay attached to one order number, from quotation to invoice.',
  },
  steps: [
    {
      title: 'Quotation',
      description: 'Prices are calculated from the BOM and actual costs, so quotes go out faster.',
    },
    {
      title: 'Sales order',
      description: 'An approved quotation becomes a sales order, with no re-entry.',
    },
    {
      title: 'BOM & materials',
      description: 'Material needs are calculated per order and checked against current stock.',
    },
    {
      title: 'Work order',
      description: 'Work orders are issued and progress at each stage can be tracked.',
    },
    {
      title: 'Delivery & invoicing',
      description:
        'Goods ship, the invoice is issued, and actual COGS per order is recorded at once.',
    },
  ],
  outcomes: [
    'The status of any order can be answered on the spot, without calling the factory.',
    'Actual COGS per order gives you solid ground for pricing the next one.',
    'Materials are bought for actual order needs, not estimates.',
  ],
}

const distributionEn: Solution = {
  name: 'Distribution',
  whatsappMessage:
    'Hello robustapp team, I would like to know more about robustapp for Distribution.',
  hub: {
    title: 'Stock & receivables',
    description:
      'Every purchase, sale, and delivery moves stock and receivables straight away, in real time.',
  },
  steps: [
    {
      title: 'Purchasing',
      description: 'POs to principals based on minimum stock and sales patterns.',
    },
    {
      title: 'Receiving & warehouse',
      description: 'Incoming goods are recorded by location, batch, and expiry date.',
    },
    {
      title: 'Sales',
      description: 'Sales orders check stock and customer credit limits straight away.',
    },
    {
      title: 'Delivery',
      description: 'Delivery notes and shipments reduce stock immediately.',
    },
    {
      title: 'Receivables & collection',
      description:
        'Receivables ageing is tracked, collections are scheduled, cash is recorded automatically.',
    },
  ],
  outcomes: [
    'Stock in the system matches stock on the shelf, in every warehouse.',
    'Credit limits are enforced before goods leave, not after.',
    'Profit by product, customer, and region without extra data work.',
  ],
}

export type SolutionKey = 'projectBased' | 'makeToOrder' | 'distribution'

const solutions: Record<Locale, Record<SolutionKey, Solution>> = {
  id: { projectBased: projectBasedSolution, makeToOrder, distribution },
  en: {
    projectBased: projectBasedSolutionEn,
    makeToOrder: makeToOrderEn,
    distribution: distributionEn,
  },
}

export function getSolution(key: SolutionKey, locale: Locale = 'id'): Solution {
  return solutions[locale][key]
}
