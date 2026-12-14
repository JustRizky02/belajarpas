# PRD: BelajarPas — Kuis Gaya Belajar

| Atribut | Keterangan |
|---------|------------|
| Versi | 1.3 |
| Status | Disetujui, siap implementasi |
| Bahasa antarmuka | Bahasa Indonesia |
| Bahasa pemrograman | TypeScript |
| Teknologi | React, Tailwind CSS, Vite (build tool), deploy di Vercel |

**Perubahan dari v1.2:**
- Waktu habis kini **otomatis pindah ke form** (tanpa dialog bertombol); jawaban dikunci dan otomatis dihitung; soal kosong dianggap 0 (TO-01 sampai TO-07, FR-14, AC-18 sampai AC-21).
- Halaman hasil menambah **3 karakteristik per gaya** (RP-06, AC-33).
- Konfirmasi keputusan: tanpa router (D20), satu tombol di hasil (D21), TypeScript (D22), warna disesuaikan dari screenshot (D11), skor dari soal terjawab (D18).

**Riwayat:** v1.1 menambah landing page, teknologi, dan timer stopwatch. v1.2 mengubah timer menjadi hitung mundur.

---

## 1. Project Overview

**BelajarPas** adalah aplikasi web satu halaman (SPA) untuk mengenali **kecenderungan gaya belajar** pengguna: **Visual**, **Auditori**, atau **Kinestetik**.

Aplikasi dibuka dengan **landing page**. Dari sana pengguna menjawab **8 pertanyaan** pilihan ganda dengan **timer hitung mundur**, mengisi **nama dan email**, lalu melihat hasil berisi nama, gaya belajar, deskripsi, karakteristik, dan tips belajar.

**Karakteristik utama**
- Landing page dan kuis adalah **satu aplikasi terintegrasi** dengan identitas visual yang sama.
- Berjalan sepenuhnya di sisi klien: tanpa backend, login, database, atau penyimpanan data.
- Sederhana, responsif, dan mudah digunakan.
- Perkiraan waktu pengerjaan sekitar 2 menit, dengan batas waktu 3 menit.

### 1.1 Asumsi dan Keputusan

| # | Keputusan | Status |
|---|-----------|--------|
| D1 | Skor seri di posisi teratas menghasilkan **hasil gabungan**. | Disetujui |
| D2 | Seluruh antarmuka berbahasa Indonesia. | Disetujui |
| D3 | Pertanyaan disusun oleh AI; urutan soal dan pilihan **tetap**. | Disetujui |
| D4 | Tombol **Kembali** tersedia antar soal, **nonaktif di Soal 1**. | Disetujui |
| D5 | Ada catatan privasi dan catatan "bukan diagnosis". | Disetujui |
| D6 | Stack: React + Tailwind CSS (Vite), deploy di Vercel. | Disetujui |
| D7 | **Tanpa router**: perpindahan layar lewat state, URL tetap `/`. | Disetujui |
| D8 | Soal pada pratinjau hero dijadikan **Soal 3** kuis. | Disetujui |
| D9 | Soal ditempatkan di posisi 3 agar identik dengan "Soal 3 dari 8, 37%". Soal lama yang mirip dihapus. | Asumsi |
| D10 | Font: **Space Grotesk** (judul) dan **Inter** (isi). | Disetujui |
| D11 | Warna diestimasi dari screenshot dan disesuaikan; tidak ada hex resmi. | Disetujui |
| D12 | Desain mobile dan layar kuis, form, hasil diturunkan dari desain landing page. | Disetujui |
| D13 | Logo diberi simbol buku terbuka putih di dalam kotak hijau. | Asumsi, belum dikonfirmasi |
| D14 | Timer **hitung mundur 3 menit (180 detik)** untuk seluruh kuis. Durasi adalah satu konstanta konfigurasi. | Hitung mundur disetujui; durasi asumsi, belum dikonfirmasi |
| D15 | Navbar tampil tetapi tidak berfungsi di layar kuis, form, dan hasil. | Disetujui |
| D16 | Animasi halus dan modern, tetap menjaga identitas desain. | Disetujui |
| D17 | **Waktu habis: jawaban otomatis dikunci dan dihitung, layar otomatis pindah ke form, soal kosong dianggap 0.** Nama dan email tetap wajib diisi sebelum hasil. | **Disetujui** |
| D18 | Hasil dihitung dari **soal yang terjawab saja**. Bila tidak ada yang terjawab, hasil tidak dibuat. | Disetujui |
| D19 | Timer belum berjalan sampai pengguna menekan "Mulai" pada kartu pengantar. | Asumsi, belum dikonfirmasi |
| D20 | Konfirmasi D7: tiga "halaman" (landing, kuis, hasil) adalah tampilan logis yang diatur state. | Disetujui |
| D21 | Halaman hasil hanya memiliki satu tombol, "Ulangi Kuis", yang menghapus data dan kembali ke landing. | Disetujui |
| D22 | Bahasa pemrograman: TypeScript. | Disetujui |
| D23 | Halaman hasil menampilkan **3 karakteristik** per gaya, terpisah dari deskripsi dan tips. | Disetujui |

### 1.2 Di Luar Cakupan
Login atau registrasi, database atau penyimpanan permanen, pengiriman email sungguhan, riwayat hasil, dashboard admin, analitik, multi-bahasa, router URL, pengacakan pertanyaan, menu anchor di navbar, batas waktu per soal, dan fitur jeda timer oleh pengguna.

---

## 2. Problem Statement

Banyak siswa SMA dan mahasiswa belum pernah merefleksikan cara belajar yang paling nyaman bagi mereka. Mereka belajar lama tetapi cepat lupa, mengikuti cara teman yang belum tentu cocok, atau bingung harus memperbaiki dari mana.

Alat yang tersedia sering terlalu panjang, berbahasa kaku, atau meminta akun. Pengguna butuh cara **cepat, ringan, dan tanpa hambatan** untuk mendapat gambaran awal kecenderungan belajarnya beserta saran praktis yang bisa langsung dicoba.

---

## 3. Project Objectives

### 3.1 Tujuan Produk
1. Memberikan gambaran awal kecenderungan gaya belajar dalam sekitar 2 menit.
2. Menyajikan hasil yang mudah dipahami disertai karakteristik dan tips praktis.
3. Memberikan pengalaman yang nyaman, menarik, dan konsisten di ponsel maupun komputer.

### 3.2 Tujuan Proyek
1. Memenuhi seluruh persyaratan tugas seleksi AI Product / Web Developer.
2. Menunjukkan proses kerja bertahap dengan bantuan AI, terdokumentasi dalam log prompt.
3. Menunjukkan kualitas keputusan produk pada kasus khusus (jawaban kosong, skor seri, input tidak valid, waktu habis).
4. Mengimplementasikan desain landing page yang diberikan secara setia dan menyatukannya dengan fitur kuis.

### 3.3 Indikator Keberhasilan

| Indikator | Target |
|-----------|--------|
| Jumlah pertanyaan | Tepat 8 |
| Seluruh kemungkinan skor menghasilkan hasil valid (termasuk seri dan kuis tidak selesai) | 100% |
| Tampilan dapat dipakai pada lebar layar 320 px ke atas | Ya |
| Tiga tombol "Mulai Kuis" pada landing page berfungsi | Ya |
| Tampilan landing page sesuai desain referensi | Ya |
| Timer hitung mundur akurat dan waktu habis ditangani tanpa error | Ya |
| Hasil tidak pernah tampil sebelum nama dan email valid | Ya |

---

## 4. Target Users

| Segmen | Karakteristik | Kebutuhan |
|--------|---------------|-----------|
| Siswa SMA | Usia sekitar 15-18 tahun, mayoritas memakai ponsel | Bahasa santai, alur singkat, tips yang bisa langsung dipraktikkan |
| Mahasiswa | Usia sekitar 18-25 tahun, memakai ponsel dan laptop | Hasil cepat, tips relevan untuk kuliah dan ujian |

Asumsi: literasi digital dasar dan tidak memiliki akun apa pun.

---

## 5. Functional Requirements

Prioritas: **M** = Must (wajib), **S** = Should (nilai tambah yang disepakati).

### 5.1 Landing Page dan Navigasi

| ID | Kebutuhan | Prioritas |
|----|-----------|-----------|
| FR-01 | Aplikasi membuka **landing page** sebagai tampilan awal. | M |
| FR-02 | Landing page memiliki **tiga tombol "Mulai Kuis"** (navbar, hero, CTA penutup) yang semuanya memulai kuis. | M |
| FR-03 | Memulai kuis menampilkan Soal 1 beserta kartu pengantar, mengosongkan seluruh state sebelumnya, menggulir tampilan ke atas, dan memindahkan fokus ke kartu pengantar. | M |
| FR-04 | Logo navbar pada landing page menggulir halus ke bagian atas. | S |
| FR-05 | Selama layar kuis, form, dan hasil, navbar **tetap tampil tetapi tidak berfungsi** (logo dan tombol tidak bereaksi pada klik atau keyboard). | M |

### 5.2 Kuis

| ID | Kebutuhan | Prioritas |
|----|-----------|-----------|
| FR-06 | Aplikasi menampilkan **tepat 8 pertanyaan**, satu per layar. | M |
| FR-07 | Setiap pertanyaan memiliki **3 pilihan**, masing-masing terpetakan ke tepat satu gaya (V/A/K). | M |
| FR-08 | Pengguna hanya dapat memilih **satu** jawaban per pertanyaan; jawaban tersimpan saat dipilih. | M |
| FR-09 | Aplikasi menampilkan **indikator progres**: teks "Soal X dari 8", persentase, dan progress bar. | M |
| FR-10 | Tombol "Lanjut" **nonaktif** sampai pengguna memilih jawaban. | M |
| FR-11 | Tombol "Kembali" menampilkan pertanyaan sebelumnya dengan jawaban tetap terpilih dan dapat diubah. Di **Soal 1 tombol ini nonaktif**. | M |
| FR-12 | Pada Soal 8, tombol "Lanjut" berubah menjadi "Lihat Hasil" dan membuka form data diri. | M |
| FR-13 | Aplikasi menampilkan **timer hitung mundur** selama layar pertanyaan (Bagian 11). | M |
| FR-14 | Saat waktu habis, kuis dikunci dan, bila ada soal terjawab, aplikasi **otomatis pindah ke form** dengan pemberitahuan (Bagian 11.2). | M |

### 5.3 Form, Hasil, dan Reset

| ID | Kebutuhan | Prioritas |
|----|-----------|-----------|
| FR-15 | Form **nama dan email** muncul sebelum hasil. Hasil tidak dapat diakses tanpa form valid, termasuk setelah waktu habis. | M |
| FR-16 | Form divalidasi sesuai Bagian 14. | M |
| FR-17 | Skor dihitung dari **seluruh jawaban final yang tersedia** sesuai Bagian 12. | M |
| FR-18 | Halaman hasil sesuai Bagian 13. | M |
| FR-19 | Skor seri menghasilkan **hasil gabungan** sesuai Bagian 12. | M |
| FR-20 | Tombol **"Ulangi Kuis"** menghapus jawaban, nama, email, dan timer, lalu kembali ke landing page. | M |
| FR-21 | Halaman hasil menampilkan rincian skor tiga gaya dan waktu pengerjaan. | S |
| FR-22 | Form menampilkan catatan privasi; halaman hasil menampilkan catatan bukan diagnosis. | S |

---

## 6. Non-Functional Requirements

| ID | Kategori | Kebutuhan |
|----|----------|-----------|
| NFR-01 | Responsif | Nyaman pada lebar 320 px hingga desktop; tanpa scroll horizontal; mobile-first. |
| NFR-02 | Kemudahan penggunaan | Satu tindakan utama per layar; area sentuh tombol dan opsi minimal 44×44 px. |
| NFR-03 | Performa | Perpindahan layar tanpa jeda terasa; tanpa pemanggilan jaringan untuk logika kuis; font dimuat dengan fallback. |
| NFR-04 | Privasi | Tidak ada data dikirim keluar perangkat atau disimpan permanen (tanpa cookie, penyimpanan lokal, atau server). Data hanya ada di memori selama sesi halaman. |
| NFR-05 | Aksesibilitas | Seluruh fitur dapat dioperasikan dengan keyboard; fokus terlihat; label form terhubung ke input; kontras memadai (teks isi minimal 4,5:1); error terbaca pembaca layar; progres dan pergantian soal diumumkan dengan sopan; timer tidak diumumkan tiap detik (hanya pada titik peringatan, TM-09); status peringatan waktu tidak hanya dibedakan lewat warna; pengguna diberi tahu tentang batas waktu sebelum timer mulai; perpindahan otomatis ke form akibat waktu habis diumumkan ke pembaca layar. |
| NFR-06 | Keamanan tampilan | Nama ditampilkan sebagai teks biasa, tidak diinterpretasikan sebagai kode. |
| NFR-07 | Kompatibilitas | Chrome, Firefox, Safari, dan Edge versi terbaru, termasuk mobile. |
| NFR-08 | Deploy | Dapat di-deploy di Vercel sebagai situs statis tanpa konfigurasi server khusus. |
| NFR-09 | Konten | Bahasa santai, sopan, mudah dipahami pelajar. |
| NFR-10 | Pemeliharaan | Konten dan konfigurasi (durasi timer) terpisah dari logika tampilan; komponen dasar dipakai ulang di landing page dan kuis. |
| NFR-11 | Gerak | Animasi menghormati `prefers-reduced-motion`. |

---

## 7. Landing Page Requirements

Landing page mengikuti desain referensi yang dilampirkan. Urutan section dari atas ke bawah:

| # | Section | Isi | Latar |
|---|---------|-----|-------|
| L1 | **Navbar** | Logo (ikon + "BelajarPas") kiri; tombol gelap berbentuk pil "Mulai Kuis" kanan | Putih |
| L2 | **Hero** | Badge "Kuis gaya belajar untuk siswa SMA dan mahasiswa"; judul "Belajar Nggak Efektif? Mungkin Gaya Belajarmu yang Belum Pas."; paragraf "Jawab 8 pertanyaan singkat, temukan gaya belajarmu (visual, auditori, atau kinestetik), dan dapatkan tips yang cocok. Gratis, cuma 2 menit."; tombol hijau "Mulai Kuis Sekarang"; teks kecil "Gratis · 8 soal · tanpa akun"; kartu pratinjau kuis di kanan | Abu-abu sangat terang |
| L3 | **Masalah** | Judul "Sudah belajar lama, tapi hasilnya begitu-begitu saja?"; tiga kartu: *Cepat lupa*, *Cara teman tidak cocok*, *Bingung mulai dari mana* | Putih (kartu krem) |
| L4 | **Manfaat** | Judul "Kenali gaya belajarmu, belajar jadi lebih terarah."; empat kartu berikon centang: tahu gaya belajar dalam 2 menit, tips praktis yang bisa langsung dicoba, belajar lebih terarah, gratis dan tanpa akun | Mint |
| L5 | **Cara kerja** | Judul "Cara kerjanya, tiga langkah saja."; tiga langkah bernomor: Jawab 8 pertanyaan, Isi nama dan email, Lihat gaya belajarmu | Putih |
| L6 | **Kamu yang mana?** | Subjudul "Ada tiga kemungkinan hasil. Satu di antaranya paling pas buatmu."; tiga kartu dengan label Visual, Auditori, Kinestetik | Abu-abu sangat terang |
| L7 | **CTA penutup** | Judul "Siap tahu cara belajar yang paling pas buatmu?"; tombol putih "Mulai Kuis Sekarang" | Hijau tua |
| L8 | **Footer** | Logo putih kiri; teks "Produk fiktif untuk tugas seleksi. Nama dan email yang kamu isi tidak disimpan." kanan | Hampir hitam |

Teks mengikuti desain referensi; deskripsi kartu mengikuti isi yang terlihat di screenshot. Informasi batas waktu **tidak** ditambahkan ke landing page agar desain tetap setia; pemberitahuannya ada di kartu pengantar kuis (Bagian 11).

### 7.1 Kartu Pratinjau Kuis (Hero)
- **Ilustrasi statis**, tidak dapat diklik atau dipilih, disembunyikan dari pembaca layar.
- Menampilkan "Soal 3 dari 8", "37%", progress bar terisi sesuai, soal, tiga opsi, opsi kedua tampil terpilih (mint). **Tanpa timer**, karena desain referensi tidak memilikinya.
- Teks soal dan opsi identik dengan Soal 3 kuis sebenarnya.

### 7.2 Tombol dan Elemen Interaktif

| Elemen | Perilaku |
|--------|----------|
| Logo navbar | Gulir halus ke atas |
| "Mulai Kuis" (navbar) | Mulai kuis |
| "Mulai Kuis Sekarang" (hero) | Mulai kuis |
| "Mulai Kuis Sekarang" (CTA penutup) | Mulai kuis |

Kartu, badge, dan section informasi tidak interaktif. Menu anchor tidak ditambahkan.

---

## 8. Desain Visual dan Responsivitas

### 8.1 Prinsip
Identitas visual desain referensi **dipertahankan**. Layar kuis, form, dan hasil diturunkan dari gaya kartu pratinjau (kartu putih, border tipis, opsi terpilih mint, tombol hijau).

### 8.2 Warna (estimasi dari screenshot, disesuaikan)

| Peran | Nilai perkiraan |
|-------|-----------------|
| Hijau utama (tombol, logo, nomor langkah, band CTA) | `#0F7B6C` |
| Mint (band manfaat, opsi terpilih, label Visual) | `#D9F2EE` |
| Kuning krem (badge hero, label Auditori) | `#FBE8B0` |
| Ungu kebiruan muda (label Kinestetik) | `#E0E3F7` |
| Gelap (tombol navbar, footer, judul) | `#1A1D23` |
| Abu-abu sangat terang (latar selang-seling) | `#F4F6F5` |
| Krem (kartu masalah) | `#FAF9F5` |
| Teks isi | abu-abu tua |
| Peringatan waktu (≤ 30 detik) | oranye atau merah bata selaras palet, disertai ikon dan teks |

Seluruh pasangan warna teks dan latar diperiksa kontrasnya saat implementasi.

### 8.3 Tipografi dan Bentuk
- Judul **Space Grotesk**, isi **Inter**.
- Kartu bersudut membulat besar (sekitar 16-20 px), border tipis, hampir tanpa bayangan.
- Tombol navbar dan badge berbentuk pil; tombol lain bersudut membulat sedang.
- Ritme latar: putih, abu terang, mint, putih, abu terang, hijau pekat, hampir hitam.

### 8.4 Logo
Kotak hijau membulat dengan simbol buku terbuka putih sederhana, di samping teks "BelajarPas". Versi footer berteks putih.

### 8.5 Animasi dan Interaksi
- Hover dan fokus pada tombol, kartu, dan opsi jawaban.
- Transisi antar soal berupa pudar dan geser singkat (maksimal sekitar 300 ms).
- Progress bar dan batang rincian skor terisi dengan animasi.
- Section landing muncul halus saat digulir.
- Timer berubah gaya halus pada fase peringatan.
- Semua animasi mengikuti NFR-11.

### 8.6 Responsivitas

| Bagian | Desktop (≥1024 px) | Tablet (640-1023 px) | Mobile (<640 px, min. 320 px) |
|--------|--------------------|----------------------|-------------------------------|
| Container | Lebar maks sekitar 1152 px, terpusat | Padding lebih besar | Padding samping 16 px |
| Navbar | Logo kiri, tombol kanan | Sama | Sama, tombol ringkas |
| Hero | 2 kolom | 1 kolom | 1 kolom: teks, tombol, lalu pratinjau; judul diperkecil |
| Masalah | 3 kartu sejajar | 3 atau 1 kolom | 1 kolom |
| Manfaat | Grid 2×2 | 2×2 | 1 kolom |
| Cara kerja | 3 langkah sejajar | Sejajar atau bertumpuk | Bertumpuk |
| Kamu yang mana | 3 kartu sejajar | Sejajar atau bertumpuk | Bertumpuk |
| CTA penutup | Judul 2 baris, tombol tengah | Sama | Judul membungkus, tombol nyaman disentuh |
| Footer | Logo kiri, teks kanan | Sama | Bertumpuk, rata kiri |
| Kuis, form, hasil | Kartu terpusat, lebar sekitar 640-720 px | Sama | Kartu selebar layar; tombol besar (min. 44 px); timer tetap terlihat tanpa menutupi soal |

Tidak boleh ada scroll horizontal pada lebar mana pun.

### 8.7 Perilaku Navbar per Layar

| Layar | Logo | Tombol "Mulai Kuis" |
|-------|------|---------------------|
| Landing | Gulir ke atas | Aktif |
| Pertanyaan, form, hasil | Tampil, **tidak bereaksi** | Tampil bergaya nonaktif, **tidak bereaksi** |

Elemen nonaktif tidak dapat difokuskan dengan keyboard dan ditandai nonaktif untuk teknologi bantu.

---

## 9. User Flow

### 9.1 Alur Utama

```
Landing Page → Soal 1 (kartu pengantar → Mulai) → ... → Soal 8 → Form Nama & Email → Halaman Hasil
     ↑                                                                                     |
     └──────────────────────────────── Ulangi Kuis ───────────────────────────────────────┘
```

| Langkah | Layar | Tindakan pengguna | Respons sistem |
|---------|-------|-------------------|----------------|
| 1 | Landing | Menekan salah satu tombol "Mulai Kuis" | Reset state, tampilkan Soal 1 dengan kartu pengantar; timer belum berjalan |
| 2 | Kartu pengantar | Membaca aturan waktu, menekan "Mulai" | Kartu tertutup, timer mulai dari 03:00 |
| 3 | Soal 1-7 | Memilih jawaban, "Lanjut" | Simpan jawaban, tampilkan soal berikutnya, perbarui progres |
| 4 | Soal 2-8 | (Opsional) "Kembali" | Tampilkan soal sebelumnya dengan jawaban terpilih |
| 5 | Soal 8 | Memilih jawaban, "Lihat Hasil" | Timer berhenti sementara, tampilkan form |
| 6 | Form | Mengisi nama dan email, "Tampilkan Hasil" | Validasi; bila valid, hitung skor dan tampilkan hasil; bila tidak, tampilkan error |
| 7 | Hasil | (Opsional) "Ulangi Kuis" | Hapus semua data, kembali ke landing |

### 9.2 Alur Alternatif

| Situasi | Perilaku |
|---------|----------|
| Waktu habis, ada soal terjawab (N ≥ 1) | Kuis dikunci, jawaban dihitung, soal kosong dianggap 0, layar **otomatis pindah ke form** dengan banner "Waktu habis! Kamu menjawab X dari 8 soal. Isi data untuk melihat hasil." |
| Waktu habis, belum ada soal terjawab (N = 0) | Tidak ada form dan hasil; tampil pemberitahuan dengan tombol "Ulangi Kuis" |
| "Kembali" di form (waktu belum habis) | Kembali ke Soal 8; jawaban tetap; timer melanjutkan dari sisa terakhir |
| Form setelah waktu habis | Tombol "Kembali" tidak tersedia |
| Mengubah jawaban lama lalu maju | Jawaban baru menimpa yang lama; skor dihitung dari jawaban final |
| Refresh halaman | Progres hilang, kembali ke landing page |
| Tombol Back browser | Tidak ditangani (tanpa router) |

---

## 10. Quiz Requirements (8 Pertanyaan)

### 10.1 Aturan Penyusunan
- Jumlah pertanyaan **tepat 8**, masing-masing **3 pilihan**: satu Visual (V), satu Auditori (A), satu Kinestetik (K).
- Posisi pilihan V/A/K bervariasi antar soal, kecuali Soal 3 yang mengikuti pratinjau desain (V, A, K).
- Panjang dan nada ketiga pilihan setara.
- Urutan soal dan pilihan **tetap**.
- Soal 3 identik dengan soal pada kartu pratinjau landing page.
- Teks soal singkat agar dapat dibaca dalam batas waktu.

### 10.2 Daftar Pertanyaan

**Soal 1.** Saat belajar untuk ujian, cara mengingat yang paling efektif bagimu adalah...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Membayangkan tampilan catatan: warna, garis bawah, dan tata letaknya | Visual |
| B | Mengerjakan soal latihan atau mempraktikkan langsung | Kinestetik |
| C | Mengucapkan atau menjelaskan ulang materi dengan suara | Auditori |

**Soal 2.** Kamu harus menemukan lokasi yang belum pernah kamu kunjungi. Kamu lebih suka...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Berangkat dulu dan menyesuaikan arah sambil berjalan | Kinestetik |
| B | Mendengarkan petunjuk arah dari seseorang | Auditori |
| C | Melihat peta atau gambar rute | Visual |

**Soal 3.** Saat belajar materi baru, kamu paling nyaman...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Melihat diagram atau catatan berwarna | Visual |
| B | Mendengarkan penjelasan atau berdiskusi | Auditori |
| C | Langsung praktik dan mencoba sendiri | Kinestetik |

**Soal 4.** Saat belajar kelompok, peran yang paling nyaman bagimu adalah...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Membuat demo atau contoh langsung untuk teman | Kinestetik |
| B | Membuat catatan, bagan, atau mind map untuk kelompok | Visual |
| C | Menjelaskan dan berdiskusi dengan teman | Auditori |

**Soal 5.** Saat belajar di rumah, hal yang paling mengganggu konsentrasimu adalah...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Meja atau ruangan yang berantakan | Visual |
| B | Suara bising dari sekitar | Auditori |
| C | Harus duduk diam terlalu lama | Kinestetik |

**Soal 6.** Saat belajar memakai aplikasi atau alat baru, kamu biasanya...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Meminta seseorang menjelaskan langkah-langkahnya | Auditori |
| B | Langsung mengutak-atik sampai bisa | Kinestetik |
| C | Menonton video tutorial atau melihat panduan bergambar | Visual |

**Soal 7.** Saat mulai bosan di kelas yang panjang, kamu cenderung...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Mencoret-coret atau menggambar di buku | Visual |
| B | Menggerakkan tangan atau kaki, atau ingin berdiri dan bergerak | Kinestetik |
| C | Bergumam atau ingin mengobrol dengan teman | Auditori |

**Soal 8.** Jika bebas memilih bahan belajar, kamu paling memilih...

| Opsi | Jawaban | Gaya |
|------|---------|------|
| A | Praktikum, proyek, atau eksperimen | Kinestetik |
| B | Podcast atau rekaman penjelasan | Auditori |
| C | Infografis, slide, atau video bergambar | Visual |

### 10.3 Distribusi
Setiap gaya muncul tepat **8 kali** dari 24 pilihan (satu kali per soal).

### 10.4 Progres
Teks "Soal X dari 8". Persentase = nomor soal ÷ 8 × 100, **dibulatkan ke bawah**: 12%, 25%, 37%, 50%, 62%, 75%, 87%, 100%. Progress bar mewakili posisi soal, bukan jumlah jawaban atau sisa waktu.

---

## 11. Timer Pengerjaan (Hitung Mundur)

### 11.1 Aturan Timer

| ID | Kebutuhan |
|----|-----------|
| TM-01 | Timer berupa **hitung mundur** berformat `mm:ss`, dimulai dari **03:00** (180 detik, satu konstanta konfigurasi) untuk **seluruh 8 soal**. |
| TM-02 | Saat kuis dimulai, Soal 1 tampil bersama **kartu pengantar**: "Kamu punya 3 menit untuk menjawab 8 soal. Jawab sesuai kebiasaanmu, tidak ada jawaban benar atau salah." dengan tombol "Mulai". Timer **baru berjalan setelah "Mulai" ditekan**; soal belum dapat dijawab selama kartu tampil. |
| TM-03 | Timer **hanya berjalan saat layar pertanyaan tampil**. Berhenti saat "Lihat Hasil" ditekan dan **melanjutkan dari sisa terakhir** bila pengguna kembali dari form ke Soal 8 (selama waktu belum habis). |
| TM-04 | Timer tetap berjalan saat "Kembali" atau "Lanjut" antar soal dan **tidak memengaruhi skor** selain membatasi waktu menjawab. |
| TM-05 | Sisa waktu dihitung dari **selisih waktu nyata**, sehingga akurat walau tab berpindah, perangkat melambat, atau browser menunda proses. Waktu tetap berjalan saat tab tidak aktif. |
| TM-06 | Timer tampil kecil dan jelas di area atas kartu soal (rata kanan). |
| TM-07 | **Fase peringatan:** saat sisa ≤ 30 detik, timer berubah gaya (warna peringatan, ikon jam, teks "Waktu hampir habis"), tidak hanya bergantung pada warna. |
| TM-08 | Waktu terpakai = 180 detik dikurangi sisa waktu saat "Lihat Hasil" ditekan (atau 180 detik bila waktu habis). Ditampilkan di halaman hasil. |
| TM-09 | Pembaca layar **tidak** mengumumkan tiap detik; pengumuman hanya pada sisa **60 detik**, **30 detik**, dan saat **waktu habis**. |
| TM-10 | "Ulangi Kuis" mereset timer ke nilai awal. |
| TM-11 | Timer **tidak berjalan di layar form**, sehingga pengguna tidak dikejar waktu saat mengisi data. |

### 11.2 Penanganan Waktu Habis (otomatis)

| ID | Kebutuhan |
|----|-----------|
| TO-01 | Saat sisa waktu mencapai `00:00`, kuis **dikunci**: pilihan jawaban dan tombol navigasi kuis tidak dapat dipakai. |
| TO-02 | Jawaban yang **sudah dipilih** pada soal yang sedang tampil (walau belum menekan "Lanjut") **tetap dihitung**. Jawaban otomatis menjadi jawaban final tanpa langkah tambahan dari pengguna. |
| TO-03 | Soal yang **belum terjawab dikosongkan dan dianggap 0**: tidak mendapat poin dan tidak diisi otomatis. |
| TO-04 | Bila jumlah soal terjawab **X ≥ 1**, aplikasi **otomatis pindah ke form** tanpa tombol tambahan. Form menampilkan banner di atas: "Waktu habis! Kamu menjawab X dari 8 soal. Isi data untuk melihat hasil." Banner diumumkan ke pembaca layar, dan fokus berpindah ke judul form. |
| TO-05 | **Nama dan email tetap wajib diisi dan valid sebelum hasil ditampilkan.** Hasil tidak pernah tampil tanpa melewati form. |
| TO-06 | Pada form setelah waktu habis, tombol "Kembali" ke soal **tidak tersedia**. Kuis tidak dapat dilanjutkan. |
| TO-07 | Bila **X = 0**, tidak ada form dan tidak ada hasil (semua skor 0 sehingga tidak ada gaya yang dapat ditentukan). Muncul dialog: "Waktu habis sebelum ada soal yang kamu jawab, jadi hasil belum bisa dibuat." dengan satu tombol **"Ulangi Kuis"** yang kembali ke landing. |
| TO-08 | Bila pengguna sudah menekan "Lihat Hasil" sebelum waktu habis, timer sudah berhenti dan peristiwa waktu habis tidak terjadi. |

---

## 12. Scoring Logic

### 12.1 Aturan Dasar
1. Tiap soal terjawab menghasilkan **1 poin** untuk gaya yang terpetakan pada jawaban terpilih.
2. Skor tiap gaya adalah jumlah poin dari seluruh soal terjawab.
3. Misalkan **N** adalah jumlah soal terjawab (0 sampai 8). **Total ketiga skor selalu sama dengan N.** Pada kuis penuh, N = 8.
4. Skor dihitung **ulang dari kumpulan jawaban final** saat hasil dibuat, bukan ditambah kumulatif. Mengganti jawaban lewat "Kembali" tidak menggandakan skor.
5. Gaya dominan adalah gaya dengan **skor tertinggi**.
6. Bila **N = 0**, hasil **tidak dibuat** (TO-07).

### 12.2 Penanganan Skor Seri

| Jumlah gaya dengan skor tertinggi | Hasil |
|-----------------------------------|-------|
| 1 | Gaya tunggal |
| 2 | **Gabungan dua gaya**, urutan tetap Visual, Auditori, Kinestetik (contoh: "Visual + Auditori") |
| 3 | **Seimbang**: "Visual + Auditori + Kinestetik" |

- Pada kuis lengkap (N = 8) hanya seri dua gaya yang mungkin: pola 4–4–0 dan 3–3–2 (urutan bebas), karena 8 tidak habis dibagi 3.
- Seri tiga gaya hanya terjadi pada kuis tidak lengkap saat N habis dibagi 3 (N = 3 dengan 1–1–1, atau N = 6 dengan 2–2–2).

### 12.3 Contoh

| N | Skor (V – A – K) | Hasil |
|---|------------------|-------|
| 8 | 5 – 2 – 1 | Visual |
| 8 | 1 – 6 – 1 | Auditori |
| 8 | 2 – 1 – 5 | Kinestetik |
| 8 | 4 – 4 – 0 | Visual + Auditori |
| 8 | 3 – 2 – 3 | Visual + Kinestetik |
| 8 | 2 – 3 – 3 | Auditori + Kinestetik |
| 5 | 3 – 1 – 1 | Visual |
| 6 | 2 – 2 – 2 | Seimbang (Visual + Auditori + Kinestetik) |
| 1 | 0 – 1 – 0 | Auditori |
| 0 | 0 – 0 – 0 | Hasil tidak dibuat |

### 12.4 Persentase
Persentase = (skor ÷ **N**) × 100, satu desimal bila perlu (37,5%). Jumlah jawaban ditampilkan berdampingan ("X dari N jawaban") untuk menghindari selisih pembulatan.

---

## 13. Result Page Requirements

### 13.1 Elemen Wajib

| ID | Elemen | Keterangan |
|----|--------|------------|
| RP-01 | Nama pengguna | "Hasil untuk [Nama]"; sudah di-trim, tampil sebagai teks biasa |
| RP-02 | Gaya belajar | Tunggal, gabungan, atau seimbang, dengan badge warna sesuai gaya |
| RP-03 | Deskripsi singkat | 2-3 kalimat |
| RP-04 | Tips belajar | Minimal 3 tips (tersedia 4 per gaya) |
| RP-05 | Tombol "Ulangi Kuis" | Kembali ke landing page dan menghapus semua data |
| RP-06 | Karakteristik | **Tepat 3 poin singkat per gaya.** Pada hasil gabungan atau seimbang, ditampilkan 3 poin untuk setiap gaya, dikelompokkan per gaya. |

Urutan tampilan: nama, gaya belajar, deskripsi, karakteristik, tips, rincian skor, waktu pengerjaan, catatan (bila ada), tombol "Ulangi Kuis".

### 13.2 Elemen Tambahan
- Rincian skor tiga gaya (jumlah jawaban, persentase, batang berwarna sesuai gaya), dengan N sebagai pembagi.
- **Waktu pengerjaan** sesuai TM-08, contoh: "Waktu pengerjaan: 01:42 dari 03:00". Bila waktu habis: "Waktu habis (03:00)".
- **Catatan soal tidak lengkap**, hanya bila N < 8: "Kamu menjawab N dari 8 soal, jadi hasil ini kurang lengkap. Coba ulangi kuis untuk hasil yang lebih akurat."
- Catatan: "Ini adalah kecenderungan berdasarkan jawabanmu, bukan diagnosis. Kamu tetap bisa memadukan berbagai cara belajar."
- Email **tidak ditampilkan** di hasil.

### 13.3 Konten Hasil

**Visual**
- Deskripsi: Kamu paling mudah memahami sesuatu lewat gambar, warna, dan tata letak. Informasi terasa lebih jelas saat bisa kamu lihat dalam bentuk diagram atau catatan yang tertata.
- Karakteristik: (1) Mudah mengingat hal yang pernah dilihat, seperti bentuk, warna, atau letak tulisan. (2) Lebih cepat paham saat ada diagram, grafik, atau ilustrasi. (3) Mudah terganggu oleh lingkungan belajar yang berantakan.
- Tips: (1) Ubah catatan menjadi peta konsep atau mind map. (2) Gunakan warna berbeda untuk topik, definisi, dan contoh. (3) Tonton video atau lihat infografis sebelum membaca teks panjang. (4) Gambar sketsa sederhana untuk proses atau rumus.

**Auditori**
- Deskripsi: Kamu paling mudah memahami sesuatu lewat suara dan percakapan. Mendengar penjelasan dan membicarakannya membantumu mengingat materi.
- Karakteristik: (1) Mudah mengingat hal yang dijelaskan secara lisan. (2) Senang berdiskusi, bertanya, dan menjelaskan ulang kepada orang lain. (3) Mudah terganggu oleh suara bising saat belajar.
- Tips: (1) Jelaskan ulang materi dengan suara keras, seolah mengajar teman. (2) Diskusikan materi bersama teman atau kelompok belajar. (3) Rekam ringkasan materi dan dengarkan kembali. (4) Manfaatkan podcast, rekaman kuliah, atau materi audio.

**Kinestetik**
- Deskripsi: Kamu paling mudah memahami sesuatu lewat tindakan dan pengalaman langsung. Mencoba dan bergerak membuat materi terasa lebih nyata.
- Karakteristik: (1) Lebih cepat paham lewat praktik dan percobaan langsung. (2) Sulit duduk diam dalam waktu lama. (3) Mengingat sesuatu lewat gerakan dan pengalaman nyata.
- Tips: (1) Langsung praktikkan materi lewat latihan soal, eksperimen, atau proyek. (2) Belajar dalam sesi pendek dan selingi dengan bergerak atau peregangan. (3) Gunakan benda nyata atau model untuk memahami konsep. (4) Sambil mengulang materi, tulis ulang atau peragakan dengan gerakan.

**Hasil gabungan (dua gaya)**
- Judul menyebut kedua gaya (misalnya "Visual + Auditori") dengan dua badge.
- Deskripsi: pernyataan bahwa skor kedua gaya seimbang, diikuti satu kalimat dari masing-masing gaya.
- Karakteristik dan tips: dikelompokkan per gaya; masing-masing 3 karakteristik dan **minimal 3 tips**.

**Hasil seimbang (tiga gaya)**
- Judul "Seimbang: Visual + Auditori + Kinestetik" dengan tiga badge.
- Deskripsi: pernyataan bahwa ketiga gaya sama kuat, diikuti satu kalimat dari masing-masing gaya.
- Karakteristik dan tips: per gaya, 3 karakteristik dan **minimal 3 tips**.

---

## 14. Validation dan Error Handling

### 14.1 Validasi Kuis

| Kondisi | Penanganan |
|---------|------------|
| Belum memilih jawaban | Tombol "Lanjut" atau "Lihat Hasil" **nonaktif**; bila ada upaya melanjutkan, tampil pesan "Pilih salah satu jawaban dulu ya." |
| Kembali ke soal sebelumnya | Jawaban sebelumnya tetap terpilih dan dapat diganti |
| Mengganti jawaban | Jawaban lama ditimpa; skor dihitung dari jawaban final |
| "Kembali" di Soal 1 | Nonaktif |
| Waktu habis | Kuis dikunci dan ditangani otomatis sesuai Bagian 11.2 |
| Tidak ada soal terjawab saat akan menghitung | Hasil tidak dibuat; pengguna ditawari "Ulangi Kuis" |

### 14.2 Validasi Form

Spasi awal dan akhir dihapus (trim) sebelum validasi.

| Field | Aturan | Pesan error |
|-------|--------|-------------|
| Nama | Wajib (tidak kosong atau hanya spasi) | "Nama wajib diisi." |
| Nama | 2-50 karakter | "Nama harus 2 sampai 50 karakter." |
| Nama | Mengandung minimal satu huruf | "Nama harus mengandung huruf." |
| Email | Wajib | "Email wajib diisi." |
| Email | Format wajar (bagian lokal, @, domain bertitik, tanpa spasi), maksimal 100 karakter | "Format email belum benar. Contoh: nama@email.com" |

**Perilaku error:** pesan muncul dekat field bermasalah, tidak hanya mengandalkan warna; fokus pindah ke field pertama yang bermasalah; pesan hilang setelah diperbaiki; data yang sudah diketik tidak terhapus; hasil tidak tampil selama form belum valid.

### 14.3 Kondisi Lain

| Kondisi | Penanganan |
|---------|------------|
| Nama panjang tanpa spasi | Teks dibungkus agar tata letak tidak rusak |
| Nama berisi tag atau karakter khusus | Tampil sebagai teks biasa |
| Enter di form | Sama dengan menekan tombol kirim |
| Klik ganda tombol | Tidak menyebabkan lompatan ganda antar layar |
| Klik logo atau tombol navbar saat kuis | Tidak ada efek |
| Waktu habis tepat saat pengguna menekan "Lanjut" atau "Lihat Hasil" | Aksi yang diproses lebih dulu menang. Bila waktu habis lebih dulu, jawaban yang sudah dipilih tetap dihitung dan alur waktu habis berjalan (TO-04 atau TO-07). |
| Refresh atau tutup halaman | Progres dan timer hilang; kembali ke landing page |

### 14.4 Catatan Transparansi
- Di kartu pengantar: aturan batas waktu 3 menit.
- Di form: "Data kamu hanya dipakai untuk menampilkan hasil di layar ini dan tidak disimpan atau dikirim ke mana pun."
- Di footer landing page: teks sesuai desain.
- Di hasil: catatan kecenderungan, bukan diagnosis.

---

## 15. Acceptance Criteria

### 15.1 Landing Page dan Integrasi

| ID | Kriteria |
|----|----------|
| AC-01 | Aplikasi dibuka pada landing page yang memuat section L1-L8 sesuai Bagian 7 dengan teks sesuai desain. |
| AC-02 | Landing page menggunakan font, warna, bentuk kartu, dan ritme latar sesuai Bagian 8; tidak ada elemen desain baru yang menyimpang dari referensi. |
| AC-03 | Ketiga tombol "Mulai Kuis" menampilkan Soal 1 dengan kartu pengantar dan state bersih; fokus berada pada kartu pengantar. |
| AC-04 | Logo navbar menggulir ke atas di landing; saat layar kuis, form, dan hasil, logo dan tombol navbar tidak bereaksi. |
| AC-05 | Kartu pratinjau hero menampilkan Soal 3 dengan teks identik dengan kuis ("Soal 3 dari 8", 37%), tanpa timer, dan tidak interaktif. |
| AC-06 | Logo memuat simbol buku terbuka putih pada kotak hijau. |
| AC-07 | Layar kuis, form, dan hasil terlihat sebagai satu produk dengan landing page. |

### 15.2 Kuis

| ID | Kriteria |
|----|----------|
| AC-08 | Kuis memuat **tepat 8 pertanyaan**, masing-masing 3 pilihan dengan satu pilihan yang dapat dipilih. |
| AC-09 | Teks progres, persentase (dibulatkan ke bawah), dan progress bar sesuai posisi soal. |
| AC-10 | "Lanjut" nonaktif sebelum ada jawaban dan aktif setelahnya. |
| AC-11 | Pada Soal 8 tombol utama berlabel "Lihat Hasil". |
| AC-12 | "Kembali" menampilkan soal sebelumnya dengan jawaban tetap terpilih; di Soal 1 tombol nonaktif. |
| AC-13 | Mengganti jawaban lalu menyelesaikan kuis menghasilkan skor sesuai jawaban final (tidak ganda). |

### 15.3 Timer dan Waktu Habis

| ID | Kriteria |
|----|----------|
| AC-14 | Kartu pengantar menampilkan aturan 3 menit; timer menampilkan `03:00` dan belum berkurang sebelum "Mulai" ditekan. |
| AC-15 | Setelah "Mulai", timer berkurang tiap detik dan akurat terhadap waktu nyata, termasuk setelah tab berpindah dan kembali. |
| AC-16 | Timer berhenti saat form tampil dan melanjutkan dari sisa terakhir bila pengguna kembali ke Soal 8 (waktu belum habis). |
| AC-17 | Pada sisa ≤ 30 detik timer berubah gaya dengan ikon dan teks pendukung, bukan hanya warna. |
| AC-18 | Saat waktu habis, pilihan jawaban dan tombol navigasi kuis terkunci. |
| AC-19 | Saat waktu habis dengan X ≥ 1, aplikasi **otomatis pindah ke form** tanpa tombol tambahan; banner "Waktu habis! Kamu menjawab X dari 8 soal. Isi data untuk melihat hasil." tampil; "Kembali" ke soal tidak tersedia; hasil baru tampil setelah nama dan email valid. |
| AC-20 | Saat waktu habis dengan X = 0, tidak ada form maupun hasil; dialog dengan tombol "Ulangi Kuis" tampil. |
| AC-21 | Jawaban yang sudah dipilih pada soal aktif saat waktu habis tetap dihitung; soal yang tidak terjawab bernilai 0 dan tidak diisi otomatis. |
| AC-22 | Waktu pengerjaan muncul di halaman hasil, dan timer ter-reset pada "Ulangi Kuis". |
| AC-23 | Pembaca layar tidak mengumumkan tiap detik; pengumuman hanya pada 60 detik, 30 detik, dan waktu habis. |

### 15.4 Form dan Hasil

| ID | Kriteria |
|----|----------|
| AC-24 | Form selalu muncul sebelum hasil; hasil tidak dapat dilihat tanpa form valid (termasuk setelah waktu habis). |
| AC-25 | Nama kosong, hanya spasi, 1 karakter, lebih dari 50 karakter, atau tanpa huruf ditolak dengan pesan sesuai. |
| AC-26 | Email kosong atau berformat salah ditolak dengan pesan sesuai; email valid diterima. |
| AC-27 | Data yang sudah diketik tidak hilang saat validasi gagal. |
| AC-28 | Semua jawaban V menghasilkan Visual, semua A menghasilkan Auditori, semua K menghasilkan Kinestetik. |
| AC-29 | Skor 5–2–1 (V–A–K) menghasilkan "Visual". |
| AC-30 | Skor 4–4–0 dan 3–3–2 menghasilkan hasil gabungan dua gaya berurutan Visual, Auditori, Kinestetik. |
| AC-31 | Kuis tidak lengkap dengan skor 2–2–2 (N = 6) menghasilkan hasil "Seimbang". |
| AC-32 | Pada kuis tidak lengkap, persentase dihitung dari N (bukan 8) dan catatan "Kamu menjawab N dari 8 soal" tampil; pada kuis lengkap catatan ini tidak tampil. |
| AC-33 | Hasil menampilkan nama, gaya belajar, deskripsi, **tepat 3 karakteristik**, dan minimal 3 tips. Hasil gabungan dan seimbang menampilkan 3 karakteristik dan minimal 3 tips **untuk setiap gaya**. |
| AC-34 | Rincian skor menampilkan jumlah dan persentase ketiga gaya dengan akurat. |
| AC-35 | Nama berisi tag atau karakter khusus tampil sebagai teks biasa dan tidak merusak halaman. |
| AC-36 | "Ulangi Kuis" kembali ke landing page; seluruh jawaban, nama, email, dan timer terhapus. |

### 15.5 Non-Fungsional

| ID | Kriteria |
|----|----------|
| AC-37 | Tampilan dapat dipakai tanpa scroll horizontal pada 320 px, tablet, dan desktop; layout sesuai Bagian 8.6; timer tetap terlihat di mobile. |
| AC-38 | Seluruh alur (termasuk kartu pengantar, perpindahan otomatis, dan dialog) dapat dilakukan hanya dengan keyboard dengan fokus selalu terlihat. |
| AC-39 | Tidak ada login, database, penyimpanan permanen, atau pengiriman data keluar perangkat. |
| AC-40 | Catatan privasi muncul di form dan footer; catatan bukan diagnosis muncul di hasil. |
| AC-41 | Dengan `prefers-reduced-motion` aktif, animasi dinonaktifkan atau disederhanakan. |
| AC-42 | Aplikasi berhasil di-deploy di Vercel dan seluruh alur berjalan di URL publik. |

---

## 16. Dokumentasi yang Dihasilkan

| Dokumen | Isi |
|---------|-----|
| `docs/PRD.md` | Dokumen ini |
| `docs/PROMPT_LOG.md` | Log prompt AI per tahap: tujuan, prompt, ringkasan respons, keputusan, serta koreksi atau penolakan saran AI |
| `docs/ARCHITECTURE.md` | Arsitektur, struktur file dan komponen, struktur data, rencana pengujian |
| `README.md` | Cara menjalankan, deploy, batasan, tautan hasil |