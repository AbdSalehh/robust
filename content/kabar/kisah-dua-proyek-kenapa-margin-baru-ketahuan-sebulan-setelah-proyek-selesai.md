---
title: "Pola Umum di Lapangan: Margin Baru Ketahuan Sebulan Setelah Proyek Selesai"
description: "Di banyak pabrik dan perusahaan angkutan alat berat, margin proyek baru dibahas di rapat bulanan, setelah tim keuangan selesai rekap."
publishedAt: 2026-11-05T07:24:33+00:00
topic: "Proyek & Margin"
cover: { src: "/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/sampul.webp", width: 1600, height: 893 }
cta: "Margin proyek sebaiknya bisa dilihat selagi proyeknya masih berjalan, bukan sebulan setelah selesai. Ceritakan alur proyek di perusahaan Anda, dan kita lihat bersama di mana titik bocornya."
---

**Jakarta, 6 November 2026** – Di banyak pabrik fabrikasi dan perusahaan angkutan alat berat, laba sebuah proyek baru dibahas di rapat bulanan, setelah tim keuangan selesai mengumpulkan PO, bon lapangan, dan rekap lembur dari beberapa bagian. Proyek yang selesai di awal bulan bisa baru dibahas angka finalnya di rapat bulan berikutnya.

Tahun ini jeda seperti itu makin berisiko. [Survei PMI September 2026](https://id.tradingeconomics.com/indonesia/manufacturing-pmi) mencatat tunggakan pekerjaan di pabrik Indonesia naik paling cepat dalam lima tahun terakhir. Sementara itu, biaya logistik nasional masih sekitar 14,5% dari PDB, dan pemerintah ingin menekannya ke 12,5%. Artinya, pesanan makin banyak, tetapi biaya yang bocor juga makin terasa.

### Poin utama

- Dua cerita proyek, satu dari pabrik dan satu dari perusahaan logistik, menunjukkan titik bocor margin yang hampir sama.
- Tidak ada bagian yang lalai. Gudang, pembelian, dan HR sudah mencatat dengan benar, tetapi catatannya tidak terikat ke proyek yang sama.
- Margin proyek sebaiknya bisa dilihat selagi proyek berjalan, bukan sebulan setelah selesai.

## Pesanan Naik, Biaya Bocor Ikut Terasa

<dl class="article-figures">
<div><dt>tunggakan pekerjaan pabrik naik paling cepat dalam lima tahun terakhir</dt><dd class="article-figure-value">5 tahun</dd><dd class="article-figure-source">PMI S&P Global, Sep 2026, via Katadata</dd></div>
<div><dt>biaya logistik nasional terhadap PDB, ditargetkan turun ke 12,5%</dt><dd class="article-figure-value">14,5%</dd><dd class="article-figure-source">Menko Perekonomian, Juli 2025, via Republika</dd></div>
</dl>

Di bawah ini ada dua cerita proyek, satu cerita dari pabrik dan satu lagi dari perusahaan logistik. Ini adalah kasus-kasus yang disimulasikan dari pola yang umum terjadi di lapangan. Mungkin ada yang terasa akrab.

## Simulasi 1, manufaktur: sistem konveyor rakitan khusus

<dl class="article-facts">
<div><dt>Perusahaan</dt><dd>Pabrik fabrikasi mesin, produksi berdasarkan pesanan</dd></div>
<div><dt>Lingkup</dt><dd>Desain, fabrikasi, instalasi, <em>commissioning</em>, pelatihan operator</dd></div>
<div><dt>Durasi</dt><dd>± 12 minggu</dd></div>
</dl>

![Industrial Conveyor System](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-1.webp)

Penawaran disusun tim sales di Excel, lengkap dengan hitungan material, jam kerja, dan target margin 18%. Setelah dua kali negosiasi, pelanggan meminta potongan harga, dan margin di atas kertas turun ke 15%. PO terbit. File Excel-nya tetap tinggal di laptop sales.

<ol class="article-timeline">
<li><p class="article-timeline-when">Minggu 2 · Perencanaan</p><p><strong>Anggaran dibuat lagi.</strong> File estimasi ada di laptop salah satu orang sales. Tim proyek akhirnya menyusun anggaran sendiri, dan beberapa asumsi biaya dari penawaran tidak ikut masuk.</p></li>
<li><p class="article-timeline-when">Minggu 4 · Eksekusi</p><p><strong>Pelat bajanya “dipinjam”.</strong> Ada pesanan lain yang lebih mendesak, dan pelat baja untuk konveyor ini kebetulan ada di gudang. Janjinya diganti nanti. Waktu dibeli lagi, harganya sudah naik dan harus cepat.</p></li>
<li><p class="article-timeline-when">Minggu 7 · Perubahan</p><p><strong>“Pak, lintasannya tambah dua meter, ya.”</strong> Permintaan ini masuk lewat WhatsApp ke kepala bengkel. Pelanggannya pelanggan lama, jadi rasanya tidak enak kalau harus bilang “nanti kami hitung dulu”. Pekerjaan langsung dikerjakan, tanpa ada yang menghitung biayanya, apalagi menagihkannya.</p></li>
<li><p class="article-timeline-when">Minggu 11 · Eksekusi</p><p><strong>Teknisi lembur di lokasi.</strong> Lemburnya dibayar lewat <em>payroll</em> seperti biasa. Hanya saja, di sistem tidak ada keterangan bahwa jam itu milik proyek konveyor.</p></li>
<li><p class="article-timeline-when">Minggu 16 · Keuangan</p><p><strong>Tutup buku.</strong> Tim keuangan mengumpulkan data dari gudang, pembelian, dan HR satu per satu. Margin proyek baru ketahuan sebulan setelah mesinnya beroperasi, dan angkanya jauh di bawah hitungan awal.</p></li>
</ol>

### Dengan robustapp Project-Based Solution

- **Perencanaan:** penawaran disusun dari estimasi proyek. Setelah disetujui, ia berlanjut menjadi _sales order_ dan proyek tanpa perlu diketik ulang, dan anggaran per aktivitas memakai angka yang sama.
- **Eksekusi:** pelat baja yang dibeli untuk konveyor direservasi atas nama proyek ini. Material ini tidak bisa terpakai pesanan lain.
- **Perubahan:** permintaan tambahan dari pelanggan dicatat sebagai aktivitas baru di proyek yang sama, dengan anggarannya sendiri. Biayanya kelihatan, dan tim keuangan tahu ada yang perlu ditagih.
- **Keuangan:** _manufacturing order_, _service order_ instalasi, dan pemakaian material semuanya membawa kode proyek dan aktivitas. Laba rugi proyek bisa dilihat langsung dari _General Ledger_, tanpa rekap manual di akhir.

## Simulasi 2, logistik proyek: memindahkan lini produksi ke pabrik baru

<dl class="article-facts">
<div><dt>Perusahaan</dt><dd>Penyedia jasa logistik proyek dan angkutan alat berat</dd></div>
<div><dt>Lingkup</dt><dd>Survei rute, mobilisasi, pengangkutan, bongkar dan <em>positioning</em> mesin</dd></div>
<div><dt>Durasi</dt><dd>± 6 minggu</dd></div>
</dl>

![Heavy Duty Construction Machinery Transportation](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-2.webp)

Di perusahaan logistik alat berat, tidak ada dua pemindahan mesin yang persis sama. Rutenya lain, alatnya lain, kondisi di lokasinya juga lain. Anehnya, cara biaya itu menghilang dari radar justru sering mirip.

<ol class="article-timeline">
<li><p class="article-timeline-when">Minggu 1 · Perencanaan</p><p><strong>Harga pakai <em>feeling</em>.</strong> Pelanggan minta penawaran cepat. Harganya diambil dari proyek mirip tahun lalu, ditambah sedikit. Tidak ada rincian biaya kru, alat, dan lain-lain untuk tiap tahap.</p></li>
<li><p class="article-timeline-when">Minggu 3 · Perubahan</p><p><strong>Dua hari menunggu.</strong> Lokasi tujuan belum siap menerima. Kru dan trailer tetap jalan argonya. Di pembukuan, biaya ini masuk ke biaya operasional umum, bukan ke proyek.</p></li>
<li><p class="article-timeline-when">Minggu 4 · Eksekusi</p><p><strong>Crane tambahan.</strong> Pengawas lapangan menelepon atasannya, dan <em>crane</em> tambahan langsung disewa. PO-nya menyusul dibuat oleh bagian pembelian, tanpa keterangan untuk proyek yang mana.</p></li>
<li><p class="article-timeline-when">Minggu 6 · Keuangan</p><p><strong>Menunggu berita acara.</strong> Mesin sudah terpasang. Tapi faktur belum bisa terbit karena berita acara yang sudah ditandatangani dan dicap pelanggan masih di tangan tim lapangan.</p></li>
<li><p class="article-timeline-when">Minggu 9 · Keuangan</p><p><strong>Tutup buku.</strong> Biaya tunggu dan sewa <em>crane</em> akhirnya ditelusuri kembali ke proyek ini. Margin yang tersisa tipis sekali dibanding perkiraan waktu menawar.</p></li>
</ol>

### Dengan robustapp Project-Based Solution

- **Perencanaan:** proyek dipecah ke aktivitas seperti survei, mobilisasi, angkut, _standby_, dan _positioning_, dengan anggaran untuk personel, peralatan, material, dan biaya lain. Struktur ini bisa disimpan sebagai _template_, jadi penawaran berikutnya tidak mulai dari nol.
- **Perencanaan:** estimasi dihitung dulu sebelum harga keluar, dan target margin bisa disimulasikan.
- **Eksekusi:** sewa _crane_ dan pemakaian sumber daya di lapangan dicatat dengan kode proyek dan aktivitas. Biaya tunggu dan sewa tambahan langsung masuk ke proyek yang benar.
- **Keuangan:** penagihan bisa dilakukan per aktivitas, dan laba rugi proyek terbaca dari _General Ledger_ dengan dimensi proyek.

## Beda industri, satu masalah

Bengkel fabrikasi dan armada trailer memang industri dengan pola operasional yang berbeda. Tapi jika diperhatikan, titik kebocoran marjin ada di tempat yang hampir sama.

| Tahap | Manufaktur | Logistik proyek | Yang menyambungkan |
| --- | --- | --- | --- |
| **Perencanaan** | Anggaran dibuat ulang dari nol | Harga diambil dari proyek tahun lalu | Estimasi → penawaran → _sales order_ tanpa ketik ulang |
| **Eksekusi** | Material dipinjam proyek lain | Sewa _crane_ tanpa kode proyek | Reservasi material dan kode proyek di setiap transaksi |
| **Perubahan** | Permintaan tambahan lewat WhatsApp | Hari tunggu yang tidak dianggarkan | Anggaran per aktivitas, rencana vs aktual di _S-curve_ |
| **Keuangan** | Margin ketahuan sebulan setelah selesai | Faktur menunggu berita acara | Penagihan per aktivitas, P&L proyek dari GL |

> Tidak ada yang lalai di sini. Hanya saja catatan proyek tidak pernah dikaitkan ke proyek yang sama.

Kalau diperhatikan, gudang mencatat, pembelian mencatat, dan HR mencatat. Semuanya bekerja dengan benar di bagiannya masing-masing. Hanya saja catatan itu tidak pernah diikat ke proyek yang sama, sehingga baru bisa disatukan setelah semuanya terlambat.

## Coba tanyakan ini di rapat direksi berikutnya

1. Dari proyek yang selesai bulan lalu, ada berapa yang marginnya masih sama dengan saat penawaran dikirim?
2. Kalau hari ini muncul biaya tambahan di lapangan, kapan biaya itu akan muncul di laporan proyek?
3. Permintaan tambahan dari pelanggan, apakah selalu tertagih? Siapa yang memastikannya?

![](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-3.webp)

Sumber data: survei PMI manufaktur Indonesia S&P Global, September 2026; pernyataan Menko Perekonomian, Juli 2025 (via Republika). Kedua cerita proyek adalah ilustrasi gabungan dari pola yang umum di lapangan.
