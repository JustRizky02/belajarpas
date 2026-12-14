import { QUIZ_DURATION_SECONDS, TOTAL_QUESTIONS } from '../config';
import { countAnswered, isValidOption } from '../lib/scoring';
import { msToSecondsLeft } from '../lib/time';
import { validateUserInfo } from '../lib/validation';
import type { QuizAction, QuizState, TimerState } from '../types/quiz';

const LAST_INDEX = TOTAL_QUESTIONS - 1;

export function createInitialState(): QuizState {
  return {
    screen: 'landing',
    currentIndex: 0,
    answers: Array<string | null>(TOTAL_QUESTIONS).fill(null),
    timer: { status: 'idle', deadline: null, remainingMs: QUIZ_DURATION_SECONDS * 1000 },
    userDraft: { name: '', email: '' },
    user: null,
  };
}

/** Sisa waktu (ms) pada saat `now`, apa pun status timer. */
export function getRemainingMs(timer: TimerState, now: number): number {
  if (timer.status === 'running' && timer.deadline !== null) {
    return Math.max(0, timer.deadline - now);
  }
  return Math.max(0, timer.remainingMs);
}

/** Sisa waktu (detik, dibulatkan ke atas) untuk ditampilkan. */
export function getSecondsLeft(timer: TimerState, now: number): number {
  return msToSecondsLeft(getRemainingMs(timer, now));
}

export function isTimeExpired(state: QuizState): boolean {
  return state.timer.status === 'expired';
}

/**
 * Waktu habis (PRD 11.2): kuis dikunci, soal kosong tetap kosong (dianggap 0).
 * Bila ada soal terjawab (N >= 1) layar otomatis pindah ke form.
 * Bila N = 0 layar tetap "quiz" dan UI menampilkan dialog "Ulangi Kuis".
 */
function expire(state: QuizState): QuizState {
  const hasAnswers = countAnswered(state.answers) >= 1;
  return {
    ...state,
    timer: { status: 'expired', deadline: null, remainingMs: 0 },
    screen: hasAnswers ? 'form' : state.screen,
  };
}

/**
 * Penjaga untuk aksi kuis. Mengembalikan null bila aksi boleh diproses.
 * Bila tidak, mengembalikan state yang harus dipakai: tidak berubah (aksi ditolak),
 * atau state "waktu habis" bila batas waktu sudah lewat (PRD 14.3: yang lebih dulu menang).
 */
function guardRunning(state: QuizState, now: number): QuizState | null {
  const { timer } = state;
  if (state.screen !== 'quiz' || timer.status !== 'running' || timer.deadline === null) return state;
  if (now >= timer.deadline) return expire(state);
  return null;
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START_QUIZ': {
      if (state.screen !== 'landing') return state;
      return { ...createInitialState(), screen: 'quiz' };
    }

    case 'BEGIN_TIMER': {
      if (state.screen !== 'quiz' || state.timer.status !== 'idle') return state;
      return {
        ...state,
        timer: {
          status: 'running',
          deadline: action.now + state.timer.remainingMs,
          remainingMs: state.timer.remainingMs,
        },
      };
    }

    case 'SELECT_ANSWER': {
      const blocked = guardRunning(state, action.now);
      if (blocked) return blocked;
      if (!isValidOption(state.currentIndex, action.optionId)) return state;
      const answers = [...state.answers];
      answers[state.currentIndex] = action.optionId;
      return { ...state, answers };
    }

    case 'NEXT': {
      const blocked = guardRunning(state, action.now);
      if (blocked) return blocked;
      if (state.answers[state.currentIndex] === null) return state;
      if (state.currentIndex >= LAST_INDEX) return state;
      return { ...state, currentIndex: state.currentIndex + 1 };
    }

    case 'PREV': {
      const blocked = guardRunning(state, action.now);
      if (blocked) return blocked;
      if (state.currentIndex <= 0) return state;
      return { ...state, currentIndex: state.currentIndex - 1 };
    }

    case 'FINISH': {
      const blocked = guardRunning(state, action.now);
      if (blocked) return blocked;
      if (state.currentIndex !== LAST_INDEX || state.answers[LAST_INDEX] === null) return state;
      return {
        ...state,
        screen: 'form',
        timer: {
          status: 'paused',
          deadline: null,
          remainingMs: Math.max(0, (state.timer.deadline as number) - action.now),
        },
      };
    }

    case 'TIME_UP': {
      const { timer } = state;
      if (state.screen !== 'quiz' || timer.status !== 'running' || timer.deadline === null) return state;
      if (action.now < timer.deadline) return state;
      return expire(state);
    }

    case 'SAVE_DRAFT': {
      if (state.screen !== 'form') return state;
      return { ...state, userDraft: action.draft };
    }

    case 'BACK_TO_QUIZ': {
      // Hanya bila waktu belum habis (TO-06): status "paused".
      if (state.screen !== 'form' || state.timer.status !== 'paused') return state;
      return {
        ...state,
        screen: 'quiz',
        userDraft: action.draft,
        timer: {
          status: 'running',
          deadline: action.now + state.timer.remainingMs,
          remainingMs: state.timer.remainingMs,
        },
      };
    }

    case 'SUBMIT_USER': {
      if (state.screen !== 'form') return state;
      if (countAnswered(state.answers) < 1) return state;
      const result = validateUserInfo(action.user);
      if (!result.valid) return state;
      return { ...state, screen: 'result', user: result.values, userDraft: result.values };
    }

    case 'RESET':
      return createInitialState();

    default:
      return state;
  }
}
