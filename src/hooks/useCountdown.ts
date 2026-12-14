import { useEffect, useReducer, useRef } from 'react';
import { getSecondsLeft } from '../state/quizReducer';
import type { TimerState } from '../types/quiz';

const TICK_MS = 250;

/**
 * Menampilkan sisa waktu (detik) dari timer berbasis `deadline` (PRD TM-05).
 * Sisa waktu selalu dihitung dari Date.now(), jadi tetap akurat walau interval tertunda
 * atau tab berpindah; event visibilitychange langsung mengoreksi tampilan.
 * `onExpire` dipanggil sekali saat batas waktu tercapai.
 */
export function useCountdown(timer: TimerState, onExpire: () => void): number {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  const { status, deadline } = timer;

  useEffect(() => {
    if (status !== 'running' || deadline === null) return;
    let fired = false;

    const check = () => {
      if (Date.now() >= deadline) {
        if (!fired) {
          fired = true;
          rerender(); // tampilan langsung 00:00, tidak bergantung pada render induk
          onExpireRef.current();
        }
      } else {
        rerender();
      }
    };

    check();
    const id = window.setInterval(check, TICK_MS);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, [status, deadline]);

  return getSecondsLeft(timer, Date.now());
}
