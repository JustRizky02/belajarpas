import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QUESTIONS } from '../data/questions';
import type { TimerState } from '../types/quiz';
import { useCountdown } from './useCountdown';
import { useQuizSession } from './useQuizSession';

const START = new Date('2026-12-14T10:00:00Z').getTime();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(START);
});
afterEach(() => {
  vi.useRealTimers();
});

const running = (deadline: number): TimerState => ({ status: 'running', deadline, remainingMs: 180_000 });

describe('useCountdown (TM-05, AC-15)', () => {
  it('idle: menampilkan 180 detik dan tidak memanggil onExpire', () => {
    const onExpire = vi.fn();
    const { result } = renderHook(() =>
      useCountdown({ status: 'idle', deadline: null, remainingMs: 180_000 }, onExpire),
    );
    act(() => vi.advanceTimersByTime(10_000));
    expect(result.current).toBe(180);
    expect(onExpire).not.toHaveBeenCalled();
  });

  it('running: sisa waktu berkurang mengikuti jam', () => {
    const onExpire = vi.fn();
    const timer = running(START + 180_000);
    const { result } = renderHook(() => useCountdown(timer, onExpire));
    expect(result.current).toBe(180);
    act(() => vi.advanceTimersByTime(5_000));
    expect(result.current).toBe(175);
    expect(onExpire).not.toHaveBeenCalled();
  });

  it('memanggil onExpire tepat sekali saat deadline tercapai', () => {
    const onExpire = vi.fn();
    const timer = running(START + 3_000);
    const { result } = renderHook(() => useCountdown(timer, onExpire));
    act(() => vi.advanceTimersByTime(2_900));
    expect(onExpire).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(600));
    expect(onExpire).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(5_000));
    expect(onExpire).toHaveBeenCalledTimes(1);
    expect(result.current).toBe(0);
  });

  it('tetap akurat setelah tab tidak aktif: visibilitychange mengoreksi dan memicu waktu habis', () => {
    const onExpire = vi.fn();
    const timer = running(START + 60_000);
    renderHook(() => useCountdown(timer, onExpire));
    // Simulasikan browser membekukan interval: jam melompat tanpa tick.
    vi.setSystemTime(START + 90_000);
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('membersihkan interval saat unmount', () => {
    const onExpire = vi.fn();
    const timer = running(START + 3_000);
    const { unmount } = renderHook(() => useCountdown(timer, onExpire));
    unmount();
    act(() => vi.advanceTimersByTime(10_000));
    expect(onExpire).not.toHaveBeenCalled();
  });
});

describe('useQuizSession', () => {
  const pick = (r: { current: ReturnType<typeof useQuizSession> }, style: 'visual' | 'auditori' | 'kinestetik') => {
    const q = r.current.currentQuestion;
    act(() => r.current.selectAnswer(q.options.find((o) => o.style === style)!.id));
  };

  it('startQuiz lalu beginTimer menjalankan timer dari Date.now()', () => {
    const { result } = renderHook(() => useQuizSession());
    act(() => result.current.startQuiz());
    expect(result.current.state.screen).toBe('quiz');
    act(() => result.current.beginTimer());
    expect(result.current.state.timer.deadline).toBe(START + 180_000);
  });

  it('turunan: canAdvance mengikuti jawaban, canGoBack nonaktif di Soal 1', () => {
    const { result } = renderHook(() => useQuizSession());
    act(() => result.current.startQuiz());
    act(() => result.current.beginTimer());
    expect(result.current.canAdvance).toBe(false);
    expect(result.current.canGoBack).toBe(false);
    pick(result, 'visual');
    expect(result.current.canAdvance).toBe(true);
    expect(result.current.answeredCount).toBe(1);
    act(() => result.current.next());
    expect(result.current.state.currentIndex).toBe(1);
    expect(result.current.canGoBack).toBe(true);
    expect(result.current.currentQuestion).toBe(QUESTIONS[1]);
  });

  it('alur penuh sampai hasil lalu reset', () => {
    const { result } = renderHook(() => useQuizSession());
    act(() => result.current.startQuiz());
    act(() => result.current.beginTimer());
    for (let i = 0; i < 8; i++) {
      pick(result, 'kinestetik');
      if (!result.current.isLastQuestion) act(() => result.current.next());
    }
    expect(result.current.isLastQuestion).toBe(true);
    act(() => result.current.finish());
    expect(result.current.state.screen).toBe('form');
    act(() => result.current.submitUser({ name: 'Budi', email: 'budi@email.com' }));
    expect(result.current.state.screen).toBe('result');
    act(() => result.current.reset());
    expect(result.current.state.screen).toBe('landing');
    expect(result.current.answeredCount).toBe(0);
  });

  it('terpadu dengan useCountdown: waktu habis otomatis memindahkan ke form (N >= 1)', () => {
    const { result } = renderHook(() => {
      const session = useQuizSession();
      const secondsLeft = useCountdown(session.state.timer, session.timeUp);
      return { session, secondsLeft };
    });
    act(() => result.current.session.startQuiz());
    act(() => result.current.session.beginTimer());
    const q = result.current.session.currentQuestion;
    act(() => result.current.session.selectAnswer(q.options[0].id));
    act(() => vi.advanceTimersByTime(179_000));
    expect(result.current.session.state.screen).toBe('quiz');
    expect(result.current.secondsLeft).toBe(1);
    act(() => vi.advanceTimersByTime(1_500));
    expect(result.current.session.state.screen).toBe('form');
    expect(result.current.session.isExpired).toBe(true);
    expect(result.current.session.state.answers.filter((a) => a !== null)).toHaveLength(1);
    expect(result.current.secondsLeft).toBe(0);
  });

  it('terpadu: waktu habis tanpa jawaban tetap di layar kuis (N = 0)', () => {
    const { result } = renderHook(() => {
      const session = useQuizSession();
      useCountdown(session.state.timer, session.timeUp);
      return session;
    });
    act(() => result.current.startQuiz());
    act(() => result.current.beginTimer());
    act(() => vi.advanceTimersByTime(181_000));
    expect(result.current.state.screen).toBe('quiz');
    expect(result.current.isExpired).toBe(true);
    expect(result.current.answeredCount).toBe(0);
  });

  it('timer berhenti di form dan melanjutkan dari sisa saat kembali ke Soal 8', () => {
    const { result } = renderHook(() => {
      const session = useQuizSession();
      const secondsLeft = useCountdown(session.state.timer, session.timeUp);
      return { session, secondsLeft };
    });
    const s = () => result.current.session;
    act(() => s().startQuiz());
    act(() => s().beginTimer());
    for (let i = 0; i < 8; i++) {
      act(() => s().selectAnswer(s().currentQuestion.options[0].id));
      if (!s().isLastQuestion) act(() => s().next());
    }
    act(() => vi.advanceTimersByTime(40_000));
    act(() => s().finish());
    expect(s().state.screen).toBe('form');
    act(() => vi.advanceTimersByTime(600_000)); // lama di form, timer tidak berjalan
    expect(s().state.timer.status).toBe('paused');
    expect(result.current.secondsLeft).toBe(140);
    act(() => s().backToQuiz({ name: '', email: '' }));
    expect(s().state.screen).toBe('quiz');
    expect(result.current.secondsLeft).toBe(140);
  });
});
