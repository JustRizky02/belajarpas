import { describe, expect, it } from 'vitest';
import { getResult } from './scoring';
import { getResultContent } from './resultContent';
import type { Scores } from '../types/quiz';

const resultFor = (scores: Scores) => {
  const answeredCount = scores.visual + scores.auditori + scores.kinestetik;
  return getResult({ scores, answeredCount })!;
};

describe('getResultContent (AC-33)', () => {
  it('hasil tunggal: judul gaya, 3 karakteristik, minimal 3 tips', () => {
    const c = getResultContent(resultFor({ visual: 5, auditori: 2, kinestetik: 1 }));
    expect(c.title).toBe('Visual');
    expect(c.groups).toHaveLength(1);
    expect(c.groups[0].characteristics).toHaveLength(3);
    expect(c.groups[0].tips.length).toBeGreaterThanOrEqual(3);
  });

  it('hasil gabungan: judul "Visual + Auditori", dua grup, deskripsi memuat kedua gaya', () => {
    const c = getResultContent(resultFor({ visual: 4, auditori: 4, kinestetik: 0 }));
    expect(c.title).toBe('Visual + Auditori');
    expect(c.groups.map((g) => g.id)).toEqual(['visual', 'auditori']);
    expect(c.description).toContain('seimbang');
    c.groups.forEach((g) => {
      expect(g.characteristics).toHaveLength(3);
      expect(g.tips.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('urutan gabungan selalu V, A, K', () => {
    expect(getResultContent(resultFor({ visual: 3, auditori: 2, kinestetik: 3 })).title).toBe('Visual + Kinestetik');
    expect(getResultContent(resultFor({ visual: 2, auditori: 3, kinestetik: 3 })).title).toBe('Auditori + Kinestetik');
  });

  it('hasil seimbang: judul berawalan "Seimbang:" dan tiga grup', () => {
    const c = getResultContent(resultFor({ visual: 2, auditori: 2, kinestetik: 2 }));
    expect(c.title).toBe('Seimbang: Visual + Auditori + Kinestetik');
    expect(c.groups).toHaveLength(3);
  });
});
