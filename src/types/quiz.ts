export type StyleId = 'visual' | 'auditori' | 'kinestetik';

export interface AnswerOption {
  /** Id unik, contoh "q3-a". Jawaban pengguna disimpan sebagai id ini. */
  id: string;
  text: string;
  /** Gaya belajar yang mendapat 1 poin bila opsi ini dipilih. */
  style: StyleId;
}

export interface Question {
  /** Id unik, contoh "q3". */
  id: string;
  text: string;
  /** Tepat 3 opsi, satu untuk tiap gaya. */
  options: [AnswerOption, AnswerOption, AnswerOption];
}

/** Jawaban per soal: id opsi terpilih, atau null bila belum dijawab. */
export type Answers = (string | null)[];

export type Scores = Record<StyleId, number>;

/** Hasil hitung mentah dari jawaban. Total skor selalu sama dengan answeredCount. */
export interface ScoreTally {
  scores: Scores;
  answeredCount: number;
}

export type ResultKind = 'single' | 'combined' | 'balanced';

export interface QuizResult {
  kind: ResultKind;
  /** Gaya dengan skor tertinggi, urutan tetap Visual, Auditori, Kinestetik. */
  styles: StyleId[];
  scores: Scores;
  /** N: jumlah soal terjawab (1 sampai 8). */
  answeredCount: number;
  /** Persentase terhadap N (belum dibulatkan). */
  percentages: Scores;
}

export interface UserInfo {
  name: string;
  email: string;
}

export interface UserInfoErrors {
  name?: string;
  email?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: UserInfoErrors;
  /** Nilai setelah di-trim. */
  values: UserInfo;
}

export interface StyleContent {
  id: StyleId;
  label: string;
  /** Satu kalimat untuk kartu "Kamu yang mana?" di landing page. */
  summary: string;
  /** Satu kalimat ringkas, dipakai pada hasil gabungan atau seimbang. */
  shortLine: string;
  description: string;
  /** Tepat 3. */
  characteristics: [string, string, string];
  /** Tepat 4. */
  tips: [string, string, string, string];
}

/* ---------- State sesi (ARCHITECTURE Bagian 6) ---------- */

export type Screen = 'landing' | 'quiz' | 'form' | 'result';
export type TimerStatus = 'idle' | 'running' | 'paused' | 'expired';

export interface TimerState {
  status: TimerStatus;
  /** Cap waktu absolut (epoch ms) saat waktu habis. Hanya terisi saat status "running". */
  deadline: number | null;
  /** Sisa waktu (ms) saat idle, dijeda, atau habis; saat running adalah sisa pada saat dimulai. */
  remainingMs: number;
}

export interface QuizState {
  screen: Screen;
  /** 0 sampai 7. */
  currentIndex: number;
  answers: Answers;
  timer: TimerState;
  /** Isi form sementara, supaya tidak hilang saat pengguna kembali ke Soal 8. */
  userDraft: UserInfo;
  /** Terisi setelah form valid. */
  user: UserInfo | null;
}

/** Aksi yang bergantung waktu membawa `now` agar reducer tetap murni. */
export type QuizAction =
  | { type: 'START_QUIZ' }
  | { type: 'BEGIN_TIMER'; now: number }
  | { type: 'SELECT_ANSWER'; optionId: string; now: number }
  | { type: 'NEXT'; now: number }
  | { type: 'PREV'; now: number }
  | { type: 'FINISH'; now: number }
  | { type: 'TIME_UP'; now: number }
  | { type: 'SAVE_DRAFT'; draft: UserInfo }
  | { type: 'BACK_TO_QUIZ'; draft: UserInfo; now: number }
  | { type: 'SUBMIT_USER'; user: UserInfo }
  | { type: 'RESET' };
