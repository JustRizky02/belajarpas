import { TOTAL_QUESTIONS } from '../config';
import { QUESTIONS } from '../data/questions';
import { STYLE_ORDER } from '../data/learningStyles';
import type { Answers, Question, QuizResult, ResultKind, ScoreTally, Scores, StyleId } from '../types/quiz';

const emptyScores = (): Scores => ({ visual: 0, auditori: 0, kinestetik: 0 });

/** Jumlah soal yang sudah dijawab (bukan null). */
export function countAnswered(answers: Answers): number {
  return answers.filter((a) => a !== null).length;
}

/**
 * Menghitung skor dari jawaban final (PRD 12.1).
 * Selalu dihitung ulang dari awal, sehingga mengganti jawaban tidak menggandakan skor.
 * Soal kosong atau id opsi yang tidak dikenal dilewati (bernilai 0).
 */
export function calculateScores(answers: Answers, questions: Question[] = QUESTIONS): ScoreTally {
  const scores = emptyScores();
  let answeredCount = 0;

  questions.forEach((question, index) => {
    const chosen = answers[index];
    if (chosen === null || chosen === undefined) return;
    const option = question.options.find((o) => o.id === chosen);
    if (!option) return;
    scores[option.style] += 1;
    answeredCount += 1;
  });

  return { scores, answeredCount };
}

/**
 * Menentukan hasil akhir (PRD 12.2). Mengembalikan null bila tidak ada soal terjawab.
 * Gaya teratas selalu disusun dengan urutan tetap Visual, Auditori, Kinestetik.
 */
export function getResult(tally: ScoreTally): QuizResult | null {
  const { scores, answeredCount } = tally;
  if (answeredCount <= 0) return null;

  const top = Math.max(...STYLE_ORDER.map((s) => scores[s]));
  const styles: StyleId[] = STYLE_ORDER.filter((s) => scores[s] === top);

  const kind: ResultKind = styles.length === 1 ? 'single' : styles.length === 2 ? 'combined' : 'balanced';

  const percentages = emptyScores();
  STYLE_ORDER.forEach((s) => {
    percentages[s] = (scores[s] / answeredCount) * 100;
  });

  return { kind, styles, scores, answeredCount, percentages };
}

/** Persentase posisi soal, dibulatkan ke bawah: 12, 25, 37, 50, 62, 75, 87, 100 (PRD 10.4). */
export function getProgressPercent(questionIndex: number, total: number = TOTAL_QUESTIONS): number {
  const position = Math.min(Math.max(questionIndex + 1, 0), total);
  return Math.floor((position / total) * 100);
}

/** Apakah id opsi termasuk soal pada indeks tertentu. */
export function isValidOption(questionIndex: number, optionId: string, questions: Question[] = QUESTIONS): boolean {
  const question = questions[questionIndex];
  return !!question && question.options.some((o) => o.id === optionId);
}
