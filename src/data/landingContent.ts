/** Teks landing page, mengikuti desain referensi (PRD Bagian 7). */
export const LANDING = {
  navCta: 'Mulai Kuis',
  hero: {
    badge: 'Kuis gaya belajar untuk siswa SMA dan mahasiswa',
    title: 'Belajar Nggak Efektif? Mungkin Gaya Belajarmu yang Belum Pas.',
    paragraph:
      'Jawab 8 pertanyaan singkat, temukan gaya belajarmu (visual, auditori, atau kinestetik), dan dapatkan tips yang cocok. Gratis, cuma 2 menit.',
    cta: 'Mulai Kuis Sekarang',
    note: 'Gratis · 8 soal · tanpa akun',
  },
  problem: {
    title: 'Sudah belajar lama, tapi hasilnya begitu-begitu saja?',
    cards: [
      { title: 'Cepat lupa', text: 'Berjam-jam membaca, tapi materinya hilang begitu ujian selesai.' },
      { title: 'Cara teman tidak cocok', text: 'Cara belajar temanmu terlihat berhasil, tapi saat kamu coba malah tidak nyambung.' },
      { title: 'Bingung mulai dari mana', text: 'Ingin memperbaiki cara belajar, tapi tidak tahu harus mengubah apa dulu.' },
    ],
  },
  benefits: {
    title: 'Kenali gaya belajarmu, belajar jadi lebih terarah.',
    cards: [
      { title: 'Tahu gaya belajarmu dalam 2 menit', text: 'Cukup jawab 8 pertanyaan singkat tentang kebiasaan belajarmu.' },
      { title: 'Tips praktis yang bisa langsung dicoba', text: 'Hasilnya dilengkapi tips singkat yang bisa kamu pakai hari itu juga.' },
      { title: 'Belajar lebih terarah', text: 'Tidak lagi membuang waktu dengan cara yang kurang cocok.' },
      { title: 'Gratis dan tanpa akun', text: 'Tidak perlu daftar atau login. Langsung mulai kapan saja.' },
    ],
  },
  howItWorks: {
    title: 'Cara kerjanya, tiga langkah saja.',
    steps: [
      { title: 'Jawab 8 pertanyaan', text: 'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu.' },
      { title: 'Isi nama dan email', text: 'Satu langkah singkat sebelum hasilnya ditampilkan.' },
      { title: 'Lihat gaya belajarmu', text: 'Dapatkan hasilnya beserta tips singkat yang cocok untukmu.' },
    ],
  },
  styles: {
    title: 'Kamu yang mana?',
    subtitle: 'Ada tiga kemungkinan hasil. Satu di antaranya paling pas buatmu.',
  },
  finalCta: {
    title: 'Siap tahu cara belajar yang paling pas buatmu?',
    cta: 'Mulai Kuis Sekarang',
  },
  footer: 'Produk fiktif untuk tugas seleksi. Nama dan email yang kamu isi tidak disimpan.',
} as const;
