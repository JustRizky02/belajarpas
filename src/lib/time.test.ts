import { describe, expect, it } from 'vitest';
import { QUIZ_DURATION_SECONDS } from '../config';
import { formatClock, formatPercent, getElapsedSeconds, msToSecondsLeft } from './time';

describe('formatClock (AC-14)', () => {
  it('180 detik menjadi 03:00 dan 0 menjadi 00:00', () => {
    expect(formatClock(180)).toBe('03:00');
    expect(formatClock(0)).toBe('00:00');
  });
  it('memformat detik satu digit dan menit lebih dari 59', () => {
    expect(formatClock(5)).toBe('00:05');
    expect(formatClock(61)).toBe('01:01');
    expect(formatClock(4510)).toBe('75:10');
  });
  it('nilai negatif atau pecahan dirapikan', () => {
    expect(formatClock(-3)).toBe('00:00');
    expect(formatClock(59.9)).toBe('00:59');
  });
});

describe('msToSecondsLeft', () => {
  it('membulatkan ke atas sehingga 00:00 hanya saat habis', () => {
    expect(msToSecondsLeft(180000)).toBe(180);
    expect(msToSecondsLeft(179001)).toBe(180);
    expect(msToSecondsLeft(1)).toBe(1);
    expect(msToSecondsLeft(0)).toBe(0);
    expect(msToSecondsLeft(-500)).toBe(0);
  });
});

describe('getElapsedSeconds (TM-08)', () => {
  it('waktu terpakai = durasi dikurangi sisa', () => {
    expect(getElapsedSeconds(78_000, QUIZ_DURATION_SECONDS)).toBe(102); // 01:42
  });
  it('waktu habis menghasilkan seluruh durasi', () => {
    expect(getElapsedSeconds(0, QUIZ_DURATION_SECONDS)).toBe(180);
  });
  it('tidak pernah di luar 0..durasi', () => {
    expect(getElapsedSeconds(999_999, QUIZ_DURATION_SECONDS)).toBe(0);
    expect(getElapsedSeconds(-10, QUIZ_DURATION_SECONDS)).toBe(180);
  });
});

describe('formatPercent', () => {
  it('memakai koma desimal Indonesia dan maksimal satu desimal', () => {
    expect(formatPercent(37.5)).toBe('37,5%');
    expect(formatPercent(50)).toBe('50%');
    expect(formatPercent(0)).toBe('0%');
    expect(formatPercent(100)).toBe('100%');
    expect(formatPercent(66.6667)).toBe('66,7%');
  });
});
