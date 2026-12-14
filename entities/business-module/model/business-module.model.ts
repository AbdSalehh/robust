/** Copy for the /modul/[slug] pages, taken from the robustapp site brief (sheets C06 to C09). */
import type { Locale } from '@/shared/i18n'
import { businessModulesEn } from './business-module.en'

export interface BusinessModuleStep {
  title: string
  body: string
}

/** The drill-down story beside a real report screenshot. */
export interface BusinessModuleReport {
  title: string
  body: string
}

/** A one-line band under the capabilities, such as compliance, with optional tags. */
export interface BusinessModuleBanner {
  label: string
  body: string
  tags?: string[]
}

export interface BusinessModuleCta {
  label: string
  href: string
}

export interface BusinessModule {
  slug: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  heroTitle: string
  heroLead: string
  heroCta?: BusinessModuleCta
  whatsappMessage: string
  processTitle: string
  processLead: string
  /** The step every other step feeds; shown as the photo card in the middle of the flow. */
  processHub: BusinessModuleStep
  processSteps: BusinessModuleStep[]
  featuresTitle: string
  featuresLead?: string
  features: string[]
  report?: BusinessModuleReport
  banner?: BusinessModuleBanner
  /** Shows the verified customer quotes; set on modules a quote speaks to. */
  testimonialTitle?: string
  closingTitle: string
}

export const businessModules: BusinessModule[] = [
  {
    slug: 'keuangan-akuntansi',
    seoTitle: 'Modul Finance & Accounting – robustapp',
    seoDescription:
      'Transaksi dari setiap divisi langsung terposting. Multi-entitas, konsolidasi, dan perpajakan Indonesia dalam satu sistem.',
    keywords: [
      'software akuntansi',
      'ERP keuangan',
      'konsolidasi multi-entitas',
      'e-Faktur',
      'PSAK',
    ],
    heroTitle: 'Tutup buku tanpa kejar-kejaran data.',
    heroLead:
      'Transaksi pembelian, penjualan, proyek, dan payroll langsung terposting ke buku besar. Finance tidak perlu lagi menunggu setoran data dari tiap divisi.',
    whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang modul Finance & Accounting.',
    processTitle: 'Alur keuangan yang tercakup',
    processLead: 'Semua bermuara di satu buku besar, tanpa berpindah aplikasi.',
    processHub: {
      title: 'Buku besar',
      body: 'Setiap transaksi dari kiri dan kanan bermuara di sini, real-time.',
    },
    processSteps: [
      { title: 'Utang usaha', body: 'Tagihan pemasok, jatuh tempo, dan pembayaran bertingkat.' },
      { title: 'Piutang usaha', body: 'Invoice, umur piutang, dan batas kredit pelanggan.' },
      { title: 'Kas & bank', body: 'Mutasi rekening dan kas kecil, siap direkonsiliasi.' },
      { title: 'Aset tetap', body: 'Perolehan hingga depresiasi, terhubung ke pembelian.' },
      {
        title: 'Pajak (PPN, PPh, e-Faktur)',
        body: 'PPN, PPh, dan e-Faktur dari transaksi yang sama.',
      },
      {
        title: 'Laporan keuangan & konsolidasi',
        body: 'Laporan per entitas dan konsolidasi grup.',
      },
    ],
    featuresTitle: 'Satu buku besar yang terisi sendiri.',
    featuresLead: 'Kemampuan utama modul keuangan, dari posting otomatis sampai konsolidasi grup.',
    features: [
      'Posting otomatis dari modul lain, tanpa input ulang.',
      'Rekonsiliasi bank lebih cepat.',
      'Multi-entitas, multi-mata uang, dan konsolidasi grup.',
      'Anggaran vs realisasi per divisi dan per proyek.',
    ],
    report: {
      title: 'Setiap angka bisa ditelusuri sampai ke transaksi asalnya.',
      body: 'Neraca, laba-rugi, arus kas, umur utang-piutang, dan laporan manajemen. Klik satu angka, turun ke akun, lalu ke dokumen sumbernya.',
    },
    banner: {
      label: 'Kepatuhan',
      body: 'Sesuai PSAK dan aturan perpajakan Indonesia, ikut diperbarui saat regulasi berubah.',
      tags: ['PSAK', 'PPN', 'PPh', 'e-Faktur'],
    },
    closingTitle: 'Lihat proses tutup buku Anda berjalan di robustapp.',
  },
  {
    slug: 'rantai-pasok',
    seoTitle: 'Modul Supply Chain Management – robustapp',
    seoDescription:
      'Pembelian, persediaan, dan gudang dalam satu jalur yang bisa ditelusuri dan langsung tercermin di keuangan.',
    keywords: [
      'software supply chain',
      'sistem persediaan',
      'manajemen gudang',
      'purchase order',
      'ERP pembelian',
    ],
    heroTitle: 'Tahu barangnya di mana, jumlahnya berapa, nilainya berapa.',
    heroLead:
      'Dari permintaan pembelian sampai barang keluar gudang, setiap pergerakan tercatat dan langsung terbaca di keuangan.',
    whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang modul Supply Chain Management.',
    processTitle: 'Alur rantai pasok yang tercakup',
    processLead:
      'Dari permintaan pembelian sampai stock opname, semua bermuara di satu catatan persediaan.',
    processHub: {
      title: 'Persediaan & gudang',
      body: 'Setiap barang masuk, pindah, dan keluar tercatat di sini, lengkap dengan nilainya.',
    },
    processSteps: [
      { title: 'Permintaan pembelian', body: 'Kebutuhan barang diajukan dari divisi mana pun.' },
      { title: 'Persetujuan', body: 'Berjenjang sesuai struktur perusahaan, bisa dari ponsel.' },
      { title: 'Purchase order', body: 'PO ke pemasok dengan harga dan termin yang disepakati.' },
      { title: 'Penerimaan barang', body: 'Barang dicocokkan dengan PO sebelum masuk stok.' },
      { title: 'Transfer antarlokasi', body: 'Perpindahan stok antargudang dan antarcabang.' },
      {
        title: 'Stock opname',
        body: 'Hitung fisik dibandingkan catatan, selisihnya langsung terlihat.',
      },
    ],
    featuresTitle: 'Stok yang selalu bisa dipertanggungjawabkan.',
    featuresLead: 'Kemampuan utama modul rantai pasok, dari persetujuan sampai evaluasi pemasok.',
    features: [
      'Persetujuan berjenjang sesuai struktur perusahaan, bisa dari ponsel.',
      'Stok multi-gudang dengan nilai persediaan real-time.',
      'Stok minimum dan saran pembelian otomatis.',
      'Evaluasi pemasok dari harga, ketepatan waktu, dan kualitas.',
    ],
    report: {
      title: 'Pergerakan barang terbaca tanpa menunggu rekap.',
      body: 'Kartu stok, mutasi persediaan, perputaran barang, dan barang yang lambat bergerak.',
    },
    closingTitle: 'Lihat alur rantai pasok Anda berjalan di robustapp.',
  },
  {
    slug: 'sdm',
    seoTitle: 'Modul Human Capital Management – robustapp',
    seoDescription:
      'Absensi, payroll, PPh21, dan BPJS yang patuh regulasi sekaligus mengikuti kebijakan internal perusahaan Anda.',
    keywords: ['software HRIS', 'aplikasi payroll', 'absensi mobile', 'PPh21', 'BPJS'],
    heroTitle: 'Kebijakan HR Anda unik. Sistemnya harus bisa mengikuti.',
    heroLead:
      'Komponen gaji, aturan lembur, pola shift, dan jenjang persetujuan disetel sesuai perusahaan, supaya HR tidak lagi menambal sistem dengan hitungan manual setiap akhir bulan.',
    whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang modul Human Capital Management.',
    processTitle: 'Siklus karyawan yang tercakup',
    processLead: 'Seluruh siklus karyawan bermuara di satu proses payroll.',
    processHub: {
      title: 'Payroll',
      body: 'Absensi, lembur, dan komponen gaji dihitung di sini setiap periode, tanpa hitungan manual.',
    },
    processSteps: [
      { title: 'Rekrutmen', body: 'Lowongan, pelamar, dan seleksi sampai kontrak.' },
      {
        title: 'Data karyawan',
        body: 'Satu profil per karyawan, dari kontrak sampai riwayat jabatan.',
      },
      { title: 'Absensi & shift', body: 'Absensi mobile dengan lokasi dan pola shift.' },
      { title: 'Cuti & lembur', body: 'Pengajuan dan persetujuan sesuai aturan perusahaan.' },
      { title: 'PPh21 & BPJS', body: 'Dihitung sesuai aturan terbaru dari data gaji yang sama.' },
      { title: 'Penilaian kinerja', body: 'Target dan penilaian berkala per karyawan.' },
      { title: 'Pengembangan', body: 'Pelatihan dan jenjang karier tercatat.' },
    ],
    featuresTitle: 'Kebijakan HR Anda, dijalankan oleh sistem.',
    featuresLead: 'Kemampuan utama modul SDM, dari absensi sampai self-service karyawan.',
    features: [
      'Absensi mobile dengan lokasi dan pola shift yang fleksibel.',
      'Payroll otomatis dengan komponen gaji yang bisa disesuaikan.',
      'PPh21 dan BPJS dihitung sesuai aturan terbaru.',
      'Self-service karyawan untuk slip gaji, cuti, dan klaim.',
      'General Affairs: aset dan fasilitas kantor.',
    ],
    testimonialTitle: 'Kata mereka yang sudah menjalankannya',
    closingTitle: 'Lihat siklus HR Anda berjalan di robustapp.',
  },
  {
    slug: 'manufaktur',
    seoTitle: 'Modul Manufacturing – robustapp',
    seoDescription:
      'Perintah kerja, pemakaian material, dan biaya produksi tercatat jelas dan langsung tersambung ke keuangan.',
    keywords: [
      'software manufaktur',
      'ERP make-to-order',
      'bill of materials',
      'perintah kerja',
      'biaya produksi',
    ],
    heroTitle: 'Lantai produksi tercatat, biaya produksi terbaca.',
    heroLead:
      'Perencanaan, material, dan perintah kerja tersambung dengan persediaan dan keuangan dalam satu jalur.',
    heroCta: { label: 'Lihat Solusi Make-to-Order', href: '/make-to-order' },
    whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang modul Manufacturing.',
    processTitle: 'Alur produksi yang tercakup',
    processLead: 'Dari BOM sampai biaya produksi, semua bermuara di perintah kerja.',
    processHub: {
      title: 'Perintah kerja',
      body: 'Setiap pesanan menjadi perintah kerja yang membawa material, jam kerja, dan biayanya sendiri.',
    },
    processSteps: [
      { title: 'BOM & routing', body: 'Struktur material dan urutan proses per produk.' },
      {
        title: 'Perencanaan kebutuhan material',
        body: 'Kebutuhan material dihitung dari pesanan dan stok.',
      },
      { title: 'Pemakaian material', body: 'Material aktual dibandingkan standar BOM.' },
      { title: 'Barang jadi', body: 'Hasil produksi masuk persediaan beserta nilainya.' },
      { title: 'Biaya produksi', body: 'Biaya per perintah kerja, langsung ke keuangan.' },
    ],
    featuresTitle: 'Biaya produksi yang terbaca per pesanan.',
    featuresLead: 'Kemampuan utama modul manufaktur untuk produksi berbasis pesanan.',
    features: [
      'BOM bertingkat dan routing produksi.',
      'Pemakaian material aktual dibandingkan standar.',
      'Biaya produksi per perintah kerja.',
    ],
    banner: {
      label: 'Untuk produksi berbasis pesanan',
      body: 'Dirancang untuk manufaktur diskrit dan make-to-order, saat setiap pesanan punya spesifikasi, material, dan biayanya sendiri.',
    },
    closingTitle: 'Lihat alur produksi Anda berjalan di robustapp.',
  },
]

export function getBusinessModules(locale: Locale = 'id'): BusinessModule[] {
  return locale === 'en' ? businessModulesEn : businessModules
}

export function findBusinessModule(
  slug: string | undefined,
  locale: Locale = 'id',
): BusinessModule | undefined {
  return getBusinessModules(locale).find((businessModule) => businessModule.slug === slug)
}
