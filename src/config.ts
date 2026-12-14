/** Konfigurasi aplikasi. Ubah nilai di sini, bukan di komponen (NFR-10). */

export const TOTAL_QUESTIONS = 8;

/** Durasi hitung mundur untuk seluruh kuis (PRD D14, TM-01). */
export const QUIZ_DURATION_SECONDS = 180;

/** Sisa waktu (detik) saat timer masuk fase peringatan (TM-07). */
export const WARNING_THRESHOLD_SECONDS = 30;

/** Sisa waktu (detik) saat pembaca layar diberi pengumuman (TM-09). */
export const ANNOUNCE_AT_SECONDS = [60, 30] as const;

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 100;
