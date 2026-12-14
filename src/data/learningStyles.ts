import type { StyleContent, StyleId } from '../types/quiz';

/** Urutan tetap untuk seluruh tampilan dan penentuan seri (PRD 12.2). */
export const STYLE_ORDER: readonly StyleId[] = ['visual', 'auditori', 'kinestetik'];

/** Konten hasil per gaya belajar (PRD Bagian 13.3). */
export const LEARNING_STYLES: Record<StyleId, StyleContent> = {
  visual: {
    id: 'visual',
    label: 'Visual',
    summary: 'Paling nyaman belajar lewat gambar, warna, diagram, dan peta pikiran.',
    shortLine: 'Kamu terbantu oleh gambar, warna, dan tata letak yang rapi.',
    description:
      'Kamu paling mudah memahami sesuatu lewat gambar, warna, dan tata letak. Informasi terasa lebih jelas saat bisa kamu lihat dalam bentuk diagram atau catatan yang tertata.',
    characteristics: [
      'Mudah mengingat hal yang pernah dilihat, seperti bentuk, warna, atau letak tulisan.',
      'Lebih cepat paham saat ada diagram, grafik, atau ilustrasi.',
      'Mudah terganggu oleh lingkungan belajar yang berantakan.',
    ],
    tips: [
      'Ubah catatan menjadi peta konsep atau mind map.',
      'Gunakan warna berbeda untuk topik, definisi, dan contoh.',
      'Tonton video atau lihat infografis sebelum membaca teks panjang.',
      'Gambar sketsa sederhana untuk proses atau rumus.',
    ],
  },
  auditori: {
    id: 'auditori',
    label: 'Auditori',
    summary: 'Paling nyaman belajar lewat mendengar, berdiskusi, dan menjelaskan ulang.',
    shortLine: 'Kamu terbantu oleh penjelasan lisan dan diskusi.',
    description:
      'Kamu paling mudah memahami sesuatu lewat suara dan percakapan. Mendengar penjelasan dan membicarakannya membantumu mengingat materi.',
    characteristics: [
      'Mudah mengingat hal yang dijelaskan secara lisan.',
      'Senang berdiskusi, bertanya, dan menjelaskan ulang kepada orang lain.',
      'Mudah terganggu oleh suara bising saat belajar.',
    ],
    tips: [
      'Jelaskan ulang materi dengan suara keras, seolah mengajar teman.',
      'Diskusikan materi bersama teman atau kelompok belajar.',
      'Rekam ringkasan materi dan dengarkan kembali.',
      'Manfaatkan podcast, rekaman kuliah, atau materi audio.',
    ],
  },
  kinestetik: {
    id: 'kinestetik',
    label: 'Kinestetik',
    summary: 'Paling nyaman belajar lewat praktik, gerak, dan mencoba langsung.',
    shortLine: 'Kamu terbantu oleh praktik langsung dan gerak.',
    description:
      'Kamu paling mudah memahami sesuatu lewat tindakan dan pengalaman langsung. Mencoba dan bergerak membuat materi terasa lebih nyata.',
    characteristics: [
      'Lebih cepat paham lewat praktik dan percobaan langsung.',
      'Sulit duduk diam dalam waktu lama.',
      'Mengingat sesuatu lewat gerakan dan pengalaman nyata.',
    ],
    tips: [
      'Langsung praktikkan materi lewat latihan soal, eksperimen, atau proyek.',
      'Belajar dalam sesi pendek dan selingi dengan bergerak atau peregangan.',
      'Gunakan benda nyata atau model untuk memahami konsep.',
      'Sambil mengulang materi, tulis ulang atau peragakan dengan gerakan.',
    ],
  },
};

export const RESULT_COPY = {
  combinedIntro: 'Skor kedua gaya ini seimbang, jadi kamu punya dua kecenderungan yang sama kuat.',
  balancedIntro: 'Skor ketiga gaya ini sama kuat, jadi kamu belajar dengan baik lewat berbagai cara.',
  balancedPrefix: 'Seimbang: ',
  incompleteNote: (answered: number, total: number) =>
    `Kamu menjawab ${answered} dari ${total} soal, jadi hasil ini kurang lengkap. Coba ulangi kuis untuk hasil yang lebih akurat.`,
  disclaimer:
    'Ini adalah kecenderungan berdasarkan jawabanmu, bukan diagnosis. Kamu tetap bisa memadukan berbagai cara belajar.',
} as const;
