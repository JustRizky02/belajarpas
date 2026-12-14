import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import type { Answers, StyleId } from '../types/quiz';
import { calculateScores, countAnswered, getProgressPercent, getResult } from './scoring';

/** Membuat jawaban dari daftar gaya per soal. null berarti belum dijawab. */
function answersFrom(styles: (StyleId | null)[]): Answers {
  return styles.map((style, i) => {
    if (style === null) return null;
    return QUESTIONS[i].options.find((o) => o.style === style)!.id;
  });
}

const fill = (style: StyleId): Answers => answersFrom(Array(8).fill(style));

/** Menyusun jawaban lengkap dengan skor V, A, K tertentu (jumlah harus 8). */
function withScores(v: number, a: number, k: number): Answers {
  const styles: StyleId[] = [
    ...Array<StyleId>(v).fill('visual'),
    ...Array<StyleId>(a).fill('auditori'),
    ...Array<StyleId>(k).fill('kinestetik'),
  ];
  return answersFrom(styles);
}

const resultOf = (answers: Answers) => getResult(calculateScores(answers));

describe('calculateScores', () => {
  it('semua V menghasilkan 8-0-0 (AC-28)', () => {
    expect(calculateScores(fill('visual'))).toEqual({
      scores: { visual: 8, auditori: 0, kinestetik: 0 },
      answeredCount: 8,
    });
  });

  it('semua A dan semua K juga benar (AC-28)', () => {
    expect(calculateScores(fill('auditori')).scores).toEqual({ visual: 0, auditori: 8, kinestetik: 0 });
    expect(calculateScores(fill('kinestetik')).scores).toEqual({ visual: 0, auditori: 0, kinestetik: 8 });
  });

  it('menghitung skor campuran 5-2-1', () => {
    expect(calculateScores(withScores(5, 2, 1)).scores).toEqual({ visual: 5, auditori: 2, kinestetik: 1 });
  });

  it('soal kosong dilewati dan total skor sama dengan N (TO-03)', () => {
    const answers = answersFrom(['visual', null, 'auditori', null, null, 'visual', null, null]);
    const { scores, answeredCount } = calculateScores(answers);
    expect(answeredCount).toBe(3);
    expect(scores.visual + scores.auditori + scores.kinestetik).toBe(3);
  });

  it('semua kosong menghasilkan N = 0', () => {
    expect(calculateScores(Array(8).fill(null)).answeredCount).toBe(0);
  });

  it('id opsi tidak dikenal diabaikan', () => {
    const answers = answersFrom(Array(8).fill('visual'));
    answers[0] = 'q99-x';
    expect(calculateScores(answers).answeredCount).toBe(7);
  });

  it('array jawaban pendek diperlakukan sebagai soal kosong', () => {
    expect(calculateScores(['q1-a']).answeredCount).toBe(1);
  });

  it('mengganti jawaban tidak menggandakan skor (AC-13)', () => {
    const first = withScores(4, 2, 2);
    const changed = [...first];
    changed[0] = QUESTIONS[0].options.find((o) => o.style === 'kinestetik')!.id;
    const before = calculateScores(first);
    const after = calculateScores(changed);
    expect(before.answeredCount).toBe(8);
    expect(after.answeredCount).toBe(8);
    expect(after.scores).toEqual({ visual: 3, auditori: 2, kinestetik: 3 });
  });

  it('countAnswered menghitung nilai non-null', () => {
    expect(countAnswered(['q1-a', null, 'q3-b'])).toBe(2);
  });
});

describe('getResult: hasil tunggal', () => {
  it('5-2-1 menghasilkan Visual (AC-29)', () => {
    const r = resultOf(withScores(5, 2, 1))!;
    expect(r.kind).toBe('single');
    expect(r.styles).toEqual(['visual']);
  });

  it('1-6-1 menghasilkan Auditori, 2-1-5 menghasilkan Kinestetik', () => {
    expect(resultOf(withScores(1, 6, 1))!.styles).toEqual(['auditori']);
    expect(resultOf(withScores(2, 1, 5))!.styles).toEqual(['kinestetik']);
  });

  it('kuis tidak lengkap: 3-1-1 pada N = 5 menghasilkan Visual', () => {
    const answers = answersFrom(['visual', 'visual', 'visual', 'auditori', 'kinestetik', null, null, null]);
    const r = resultOf(answers)!;
    expect(r.styles).toEqual(['visual']);
    expect(r.answeredCount).toBe(5);
  });

  it('satu soal terjawab menghasilkan gaya tersebut', () => {
    const r = resultOf(answersFrom([null, null, 'auditori', null, null, null, null, null]))!;
    expect(r.kind).toBe('single');
    expect(r.styles).toEqual(['auditori']);
  });
});

describe('getResult: skor seri (AC-30, AC-31)', () => {
  it('4-4-0 dan semua permutasinya menghasilkan gabungan dua gaya berurutan V, A, K', () => {
    expect(resultOf(withScores(4, 4, 0))!.styles).toEqual(['visual', 'auditori']);
    expect(resultOf(withScores(4, 0, 4))!.styles).toEqual(['visual', 'kinestetik']);
    expect(resultOf(withScores(0, 4, 4))!.styles).toEqual(['auditori', 'kinestetik']);
  });

  it('3-3-2 dan semua permutasinya menghasilkan gabungan dua gaya', () => {
    expect(resultOf(withScores(3, 3, 2))!.styles).toEqual(['visual', 'auditori']);
    expect(resultOf(withScores(3, 2, 3))!.styles).toEqual(['visual', 'kinestetik']);
    expect(resultOf(withScores(2, 3, 3))!.styles).toEqual(['auditori', 'kinestetik']);
    expect(resultOf(withScores(3, 3, 2))!.kind).toBe('combined');
  });

  it('seri tiga gaya pada N = 6 (2-2-2) menghasilkan Seimbang', () => {
    const answers = answersFrom(['visual', 'visual', 'auditori', 'auditori', 'kinestetik', 'kinestetik', null, null]);
    const r = resultOf(answers)!;
    expect(r.kind).toBe('balanced');
    expect(r.styles).toEqual(['visual', 'auditori', 'kinestetik']);
  });

  it('seri tiga gaya pada N = 3 (1-1-1) menghasilkan Seimbang', () => {
    const answers = answersFrom(['visual', 'auditori', 'kinestetik', null, null, null, null, null]);
    expect(resultOf(answers)!.kind).toBe('balanced');
  });

  it('seri 0-0-0 (N = 0) tidak menghasilkan hasil (TO-07)', () => {
    expect(resultOf(Array(8).fill(null))).toBeNull();
  });
});

describe('getResult: persentase (AC-32, AC-34)', () => {
  it('memakai N sebagai pembagi pada kuis lengkap', () => {
    const r = resultOf(withScores(3, 3, 2))!;
    expect(r.percentages).toEqual({ visual: 37.5, auditori: 37.5, kinestetik: 25 });
  });

  it('memakai N (bukan 8) pada kuis tidak lengkap', () => {
    const answers = answersFrom(['visual', 'visual', 'auditori', null, null, null, null, null]);
    const r = resultOf(answers)!;
    expect(r.answeredCount).toBe(3);
    expect(r.percentages.visual).toBeCloseTo(66.667, 2);
    expect(r.percentages.auditori).toBeCloseTo(33.333, 2);
    expect(r.percentages.kinestetik).toBe(0);
  });
});

describe('invarian untuk seluruh 6.561 kombinasi jawaban lengkap', () => {
  it('total skor 8, seri hanya dua gaya (4-4-0 atau 3-3-2), tidak pernah balanced', () => {
    for (let n = 0; n < 3 ** 8; n++) {
      let rest = n;
      const answers: Answers = QUESTIONS.map((q) => {
        const option = q.options[rest % 3];
        rest = Math.floor(rest / 3);
        return option.id;
      });
      const tally = calculateScores(answers);
      const { visual, auditori, kinestetik } = tally.scores;
      expect(visual + auditori + kinestetik).toBe(8);
      const r = getResult(tally)!;
      expect(r.kind).not.toBe('balanced');
      if (r.kind === 'combined') {
        const sorted = [visual, auditori, kinestetik].sort((a, b) => b - a).join('-');
        expect(['4-4-0', '3-3-2']).toContain(sorted);
      }
      expect(r.styles.length).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('getProgressPercent (AC-09)', () => {
  it('dibulatkan ke bawah: 12, 25, 37, 50, 62, 75, 87, 100', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((i) => getProgressPercent(i))).toEqual([12, 25, 37, 50, 62, 75, 87, 100]);
  });

  it('Soal 3 menampilkan 37% seperti desain referensi', () => {
    expect(getProgressPercent(2)).toBe(37);
  });
});
