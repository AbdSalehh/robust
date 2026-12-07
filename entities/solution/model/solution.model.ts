export interface SolutionStep {
  title: string
  description: string
}

export interface Solution {
  name: string
  whatsappMessage: string
  steps: SolutionStep[]
  outcomes: string[]
}

export const projectBasedSolution: Solution = {
  name: 'Project-Based Solution',
  whatsappMessage: 'Halo tim robustapp, saya ingin tahu tentang Project-Based Solution.',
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
