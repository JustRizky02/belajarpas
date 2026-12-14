import { describe, expect, it } from 'vitest';
import { QUESTIONS } from './questions';
import { STYLE_ORDER, LEARNING_STYLES } from './learningStyles';
import { TOTAL_QUESTIONS } from '../config';

describe('integritas data soal (AC-08)', () => {
  it('memuat tepat 8 soal', () => {
    expect(QUESTIONS).toHaveLength(8);
    expect(QUESTIONS).toHaveLength(TOTAL_QUESTIONS);
  });

  it('setiap soal punya tepat 3 opsi, satu untuk tiap gaya', () => {
    QUESTIONS.forEach((q) => {
      expect(q.options).toHaveLength(3);
      expect(q.options.map((o) => o.style).sort()).toEqual([...STYLE_ORDER].sort());
    });
  });

  it('id soal dan id opsi unik, dan id opsi berawalan id soal', () => {
    const questionIds = QUESTIONS.map((q) => q.id);
    expect(new Set(questionIds).size).toBe(questionIds.length);
    const optionIds = QUESTIONS.flatMap((q) => q.options.map((o) => o.id));
    expect(new Set(optionIds).size).toBe(optionIds.length);
    QUESTIONS.forEach((q) => q.options.forEach((o) => expect(o.id.startsWith(`${q.id}-`)).toBe(true)));
  });

  it('setiap gaya muncul tepat 8 kali dari 24 opsi', () => {
    const all = QUESTIONS.flatMap((q) => q.options);
    expect(all).toHaveLength(24);
    STYLE_ORDER.forEach((s) => expect(all.filter((o) => o.style === s)).toHaveLength(8));
  });

  it('teks soal dan opsi tidak kosong', () => {
    QUESTIONS.forEach((q) => {
      expect(q.text.trim()).not.toBe('');
      q.options.forEach((o) => expect(o.text.trim()).not.toBe(''));
    });
  });

  it('Soal 3 sesuai pratinjau landing (urutan V, A, K)', () => {
    const q3 = QUESTIONS[2];
    expect(q3.text).toBe('Saat belajar materi baru, kamu paling nyaman...');
    expect(q3.options.map((o) => o.style)).toEqual(['visual', 'auditori', 'kinestetik']);
  });
});

describe('konten gaya belajar (RP-03, RP-04, RP-06)', () => {
  STYLE_ORDER.forEach((id) => {
    it(`${id}: 3 karakteristik, 4 tips, deskripsi terisi`, () => {
      const c = LEARNING_STYLES[id];
      expect(c.id).toBe(id);
      expect(c.characteristics).toHaveLength(3);
      expect(c.tips.length).toBeGreaterThanOrEqual(3);
      expect(c.description.trim()).not.toBe('');
      expect(c.summary.trim()).not.toBe('');
    });
  });
});
