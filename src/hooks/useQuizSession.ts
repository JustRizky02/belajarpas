import { useMemo, useReducer } from 'react';
import { TOTAL_QUESTIONS } from '../config';
import { QUESTIONS } from '../data/questions';
import { countAnswered } from '../lib/scoring';
import { createInitialState, quizReducer } from '../state/quizReducer';
import type { UserInfo } from '../types/quiz';

/**
 * Jembatan antara React dan reducer. Menyuntikkan Date.now() ke aksi yang bergantung waktu
 * sehingga reducer tetap murni.
 */
export function useQuizSession() {
  const [state, dispatch] = useReducer(quizReducer, undefined, createInitialState);

  const actions = useMemo(
    () => ({
      startQuiz: () => dispatch({ type: 'START_QUIZ' }),
      beginTimer: () => dispatch({ type: 'BEGIN_TIMER', now: Date.now() }),
      selectAnswer: (optionId: string) => dispatch({ type: 'SELECT_ANSWER', optionId, now: Date.now() }),
      next: () => dispatch({ type: 'NEXT', now: Date.now() }),
      prev: () => dispatch({ type: 'PREV', now: Date.now() }),
      finish: () => dispatch({ type: 'FINISH', now: Date.now() }),
      timeUp: () => dispatch({ type: 'TIME_UP', now: Date.now() }),
      saveDraft: (draft: UserInfo) => dispatch({ type: 'SAVE_DRAFT', draft }),
      backToQuiz: (draft: UserInfo) => dispatch({ type: 'BACK_TO_QUIZ', draft, now: Date.now() }),
      submitUser: (user: UserInfo) => dispatch({ type: 'SUBMIT_USER', user }),
      reset: () => dispatch({ type: 'RESET' }),
    }),
    [],
  );

  const answeredCount = countAnswered(state.answers);
  const currentQuestion = QUESTIONS[state.currentIndex];
  const selectedOptionId = state.answers[state.currentIndex];
  const isLastQuestion = state.currentIndex === TOTAL_QUESTIONS - 1;
  const isExpired = state.timer.status === 'expired';
  const canGoBack = state.currentIndex > 0 && !isExpired;
  const canAdvance = selectedOptionId !== null && !isExpired;

  return {
    state,
    ...actions,
    currentQuestion,
    selectedOptionId,
    answeredCount,
    isLastQuestion,
    isExpired,
    canGoBack,
    canAdvance,
  };
}
