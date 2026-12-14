import type { Question } from '../types/quiz';

/**
 * Delapan soal kuis (PRD Bagian 10.2). Urutan soal dan opsi TETAP.
 * Soal 3 identik dengan kartu pratinjau di landing page.
 */
export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'Saat belajar untuk ujian, cara mengingat yang paling efektif bagimu adalah...',
    options: [
      { id: 'q1-a', text: 'Membayangkan tampilan catatan: warna, garis bawah, dan tata letaknya', style: 'visual' },
      { id: 'q1-b', text: 'Mengerjakan soal latihan atau mempraktikkan langsung', style: 'kinestetik' },
      { id: 'q1-c', text: 'Mengucapkan atau menjelaskan ulang materi dengan suara', style: 'auditori' },
    ],
  },
  {
    id: 'q2',
    text: 'Kamu harus menemukan lokasi yang belum pernah kamu kunjungi. Kamu lebih suka...',
    options: [
      { id: 'q2-a', text: 'Berangkat dulu dan menyesuaikan arah sambil berjalan', style: 'kinestetik' },
      { id: 'q2-b', text: 'Mendengarkan petunjuk arah dari seseorang', style: 'auditori' },
      { id: 'q2-c', text: 'Melihat peta atau gambar rute', style: 'visual' },
    ],
  },
  {
    id: 'q3',
    text: 'Saat belajar materi baru, kamu paling nyaman...',
    options: [
      { id: 'q3-a', text: 'Melihat diagram atau catatan berwarna', style: 'visual' },
      { id: 'q3-b', text: 'Mendengarkan penjelasan atau berdiskusi', style: 'auditori' },
      { id: 'q3-c', text: 'Langsung praktik dan mencoba sendiri', style: 'kinestetik' },
    ],
  },
  {
    id: 'q4',
    text: 'Saat belajar kelompok, peran yang paling nyaman bagimu adalah...',
    options: [
      { id: 'q4-a', text: 'Membuat demo atau contoh langsung untuk teman', style: 'kinestetik' },
      { id: 'q4-b', text: 'Membuat catatan, bagan, atau mind map untuk kelompok', style: 'visual' },
      { id: 'q4-c', text: 'Menjelaskan dan berdiskusi dengan teman', style: 'auditori' },
    ],
  },
  {
    id: 'q5',
    text: 'Saat belajar di rumah, hal yang paling mengganggu konsentrasimu adalah...',
    options: [
      { id: 'q5-a', text: 'Meja atau ruangan yang berantakan', style: 'visual' },
      { id: 'q5-b', text: 'Suara bising dari sekitar', style: 'auditori' },
      { id: 'q5-c', text: 'Harus duduk diam terlalu lama', style: 'kinestetik' },
    ],
  },
  {
    id: 'q6',
    text: 'Saat belajar memakai aplikasi atau alat baru, kamu biasanya...',
    options: [
      { id: 'q6-a', text: 'Meminta seseorang menjelaskan langkah-langkahnya', style: 'auditori' },
      { id: 'q6-b', text: 'Langsung mengutak-atik sampai bisa', style: 'kinestetik' },
      { id: 'q6-c', text: 'Menonton video tutorial atau melihat panduan bergambar', style: 'visual' },
    ],
  },
  {
    id: 'q7',
    text: 'Saat mulai bosan di kelas yang panjang, kamu cenderung...',
    options: [
      { id: 'q7-a', text: 'Mencoret-coret atau menggambar di buku', style: 'visual' },
      { id: 'q7-b', text: 'Menggerakkan tangan atau kaki, atau ingin berdiri dan bergerak', style: 'kinestetik' },
      { id: 'q7-c', text: 'Bergumam atau ingin mengobrol dengan teman', style: 'auditori' },
    ],
  },
  {
    id: 'q8',
    text: 'Jika bebas memilih bahan belajar, kamu paling memilih...',
    options: [
      { id: 'q8-a', text: 'Praktikum, proyek, atau eksperimen', style: 'kinestetik' },
      { id: 'q8-b', text: 'Podcast atau rekaman penjelasan', style: 'auditori' },
      { id: 'q8-c', text: 'Infografis, slide, atau video bergambar', style: 'visual' },
    ],
  },
];
