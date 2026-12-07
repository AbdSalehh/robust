/** Copy for the /modul/[slug] pages, taken from the robustapp site brief (sheets C06 to C09). */

export interface BusinessModuleRow {
  title: string
  body: string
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
  processSteps: string[]
  featuresTitle: string
  features: string[]
  infoRows: BusinessModuleRow[]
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
    processSteps: [
      'Utang usaha',
      'Piutang usaha',
      'Kas & bank',
      'Aset tetap',
      'Buku besar',
      'Pajak (PPN, PPh, e-Faktur)',
      'Laporan keuangan & konsolidasi',
    ],
    featuresTitle: 'Kemampuan utama',
    features: [
      'Posting otomatis dari modul lain, tanpa input ulang.',
      'Rekonsiliasi bank lebih cepat.',
      'Multi-entitas, multi-mata uang, dan konsolidasi grup.',
      'Anggaran vs realisasi per divisi dan per proyek.',
    ],
    infoRows: [
      {
        title: 'Kepatuhan',
        body: 'Sesuai PSAK dan aturan perpajakan Indonesia, ikut diperbarui saat regulasi berubah.',
      },
      {
        title: 'Laporan',
        body: 'Neraca, laba-rugi, arus kas, umur utang-piutang, dan laporan manajemen. Setiap angka bisa ditelusuri sampai ke transaksi asalnya.',
      },
    ],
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
    processSteps: [
      'Permintaan pembelian',
      'Persetujuan',
      'Purchase order',
      'Penerimaan barang',
      'Persediaan & gudang',
      'Transfer antarlokasi',
      'Stock opname',
    ],
    featuresTitle: 'Kemampuan utama',
    features: [
      'Persetujuan berjenjang sesuai struktur perusahaan, bisa dari ponsel.',
      'Stok multi-gudang dengan nilai persediaan real-time.',
      'Stok minimum dan saran pembelian otomatis.',
      'Evaluasi pemasok dari harga, ketepatan waktu, dan kualitas.',
    ],
    infoRows: [
      {
        title: 'Laporan',
        body: 'Kartu stok, mutasi persediaan, perputaran barang, dan barang yang lambat bergerak.',
      },
    ],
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
    processSteps: [
      'Rekrutmen',
      'Data karyawan',
      'Absensi & shift',
      'Cuti & lembur',
      'Payroll',
      'PPh21 & BPJS',
      'Penilaian kinerja',
      'Pengembangan',
    ],
    featuresTitle: 'Kemampuan utama',
    features: [
      'Absensi mobile dengan lokasi dan pola shift yang fleksibel.',
      'Payroll otomatis dengan komponen gaji yang bisa disesuaikan.',
      'PPh21 dan BPJS dihitung sesuai aturan terbaru.',
      'Self-service karyawan untuk slip gaji, cuti, dan klaim.',
      'General Affairs: aset dan fasilitas kantor.',
    ],
    infoRows: [],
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
    processSteps: [
      'BOM & routing',
      'Perencanaan kebutuhan material',
      'Perintah kerja',
      'Pemakaian material',
      'Barang jadi',
      'Biaya produksi',
    ],
    featuresTitle: 'Kemampuan utama',
    features: [
      'BOM bertingkat dan routing produksi.',
      'Pemakaian material aktual dibandingkan standar.',
      'Biaya produksi per perintah kerja.',
    ],
    infoRows: [
      {
        title: 'Untuk produksi berbasis pesanan',
        body: 'Dirancang untuk manufaktur diskrit dan make-to-order, saat setiap pesanan punya spesifikasi, material, dan biayanya sendiri.',
      },
    ],
    closingTitle: 'Lihat alur produksi Anda berjalan di robustapp.',
  },
]

export function findBusinessModule(slug: string | undefined): BusinessModule | undefined {
  return businessModules.find((businessModule) => businessModule.slug === slug)
}
