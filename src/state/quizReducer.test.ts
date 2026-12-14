import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import { QUIZ_DURATION_SECONDS } from '../config';
import type { QuizAction, QuizState, StyleId } from '../types/quiz';
import { createInitialState, getRemainingMs, getSecondsLeft, quizReducer } from './quizReducer';

const T0 = 1_000_000;
const DURATION = QUIZ_DURATION_SECONDS * 1000;
const DEADLINE = T0 + DURATION;

const run = (state: QuizState, ...actions: QuizAction[]) => actions.reduce(quizReducer, state);
const optionId = (qIndex: number, style: StyleId) => QUESTIONS[qIndex].options.find((o) => o.style === style)!.id;

/** State kuis yang sudah berjalan di Soal 1 (timer mulai pada T0). */
const running = () =>
  run(createInitialState(), { type: 'START_QUIZ' }, { type: 'BEGIN_TIMER', now: T0 });

/** Menjawab soal aktif lalu maju (kecuali soal terakhir). */
function answerAndNext(state: QuizState, style: StyleId, now = T0 + 1000): QuizState {
  const id = optionId(state.currentIndex, style);
  const next = run(state, { type: 'SELECT_ANSWER', optionId: id, now });
  return state.currentIndex < 7 ? run(next, { type: 'NEXT', now }) : next;
}

/** Menjawab Soal 1..count dengan gaya tertentu, berhenti di soal ke-count (belum maju). */
function answered(count: number, style: StyleId = 'visual'): QuizState {
  let s = running();
  for (let i = 0; i < count; i++) {
    s = run(s, { type: 'SELECT_ANSWER', optionId: optionId(i, style), now: T0 + 1000 });
    if (i < count - 1) s = run(s, { type: 'NEXT', now: T0 + 1000 });
  }
  return s;
}

/** Kuis lengkap, siap menekan "Lihat Hasil" di Soal 8. */
const allAnswered = () => {
  let s = running();
  for (let i = 0; i < 8; i++) s = answerAndNext(s, 'visual');
  return s;
};

describe('state awal', () => {
  it('landing, 8 jawaban null, timer idle 180 detik, tanpa user', () => {
    const s = createInitialState();
    expect(s.screen).toBe('landing');
    expect(s.currentIndex).toBe(0);
    expect(s.answers).toEqual(Array(8).fill(null));
    expect(s.timer).toEqual({ status: 'idle', deadline: null, remainingMs: DURATION });
    expect(s.user).toBeNull();
  });
});

describe('START_QUIZ dan BEGIN_TIMER (FR-03, TM-02)', () => {
  it('START_QUIZ membuka layar kuis dengan timer belum berjalan', () => {
    const s = run(createInitialState(), { type: 'START_QUIZ' });
    expect(s.screen).toBe('quiz');
    expect(s.timer.status).toBe('idle');
    expect(getSecondsLeft(s.timer, T0)).toBe(180);
  });

  it('START_QUIZ diabaikan di luar landing (klik ganda aman)', () => {
    const s = running();
    expect(run(s, { type: 'START_QUIZ' })).toBe(s);
  });

  it('BEGIN_TIMER menetapkan deadline = now + 180 detik', () => {
    const s = running();
    expect(s.timer.status).toBe('running');
    expect(s.timer.deadline).toBe(DEADLINE);
  });

  it('BEGIN_TIMER diabaikan bila bukan idle', () => {
    const s = running();
    expect(run(s, { type: 'BEGIN_TIMER', now: T0 + 5000 })).toBe(s);
  });

  it('jawaban ditolak sebelum timer dimulai (kartu pengantar)', () => {
    const s = run(createInitialState(), { type: 'START_QUIZ' });
    expect(run(s, { type: 'SELECT_ANSWER', optionId: optionId(0, 'visual'), now: T0 })).toBe(s);
  });
});

describe('SELECT_ANSWER, NEXT, PREV (AC-10, AC-12, AC-13)', () => {
  it('menyimpan jawaban pada soal aktif', () => {
    const s = run(running(), { type: 'SELECT_ANSWER', optionId: optionId(0, 'auditori'), now: T0 + 500 });
    expect(s.answers[0]).toBe('q1-c');
  });

  it('menolak id opsi dari soal lain atau tidak dikenal', () => {
    const s = running();
    expect(run(s, { type: 'SELECT_ANSWER', optionId: 'q2-a', now: T0 + 1 })).toBe(s);
    expect(run(s, { type: 'SELECT_ANSWER', optionId: 'xyz', now: T0 + 1 })).toBe(s);
  });

  it('NEXT ditolak sebelum ada jawaban', () => {
    const s = running();
    expect(run(s, { type: 'NEXT', now: T0 + 1 })).toBe(s);
  });

  it('NEXT maju setelah dijawab', () => {
    expect(answerAndNext(running(), 'visual').currentIndex).toBe(1);
  });

  it('NEXT ditolak di soal terakhir', () => {
    const s = answered(8);
    expect(s.currentIndex).toBe(7);
    expect(run(s, { type: 'NEXT', now: T0 + 2000 })).toBe(s);
  });

  it('PREV ditolak di Soal 1 dan mundur di soal lain', () => {
    const s = running();
    expect(run(s, { type: 'PREV', now: T0 + 1 })).toBe(s);
    expect(run(answerAndNext(s, 'visual'), { type: 'PREV', now: T0 + 2 }).currentIndex).toBe(0);
  });

  it('jawaban tetap terpilih saat kembali dan dapat diganti tanpa menambah jumlah terjawab', () => {
    let s = answerAndNext(running(), 'visual'); // di Soal 2
    s = run(s, { type: 'PREV', now: T0 + 2000 });
    expect(s.answers[0]).toBe('q1-a');
    s = run(s, { type: 'SELECT_ANSWER', optionId: optionId(0, 'kinestetik'), now: T0 + 2500 });
    expect(s.answers[0]).toBe('q1-b');
    expect(s.answers.filter((a) => a !== null)).toHaveLength(1);
  });

  it('tidak memutasi state sebelumnya', () => {
    const before = running();
    const snapshot = JSON.stringify(before);
    run(before, { type: 'SELECT_ANSWER', optionId: optionId(0, 'visual'), now: T0 + 1 });
    expect(JSON.stringify(before)).toBe(snapshot);
  });
});

describe('FINISH (FR-12, TM-03)', () => {
  it('di Soal 8 menjeda timer dan membuka form', () => {
    const s = run(allAnswered(), { type: 'FINISH', now: T0 + 60_000 });
    expect(s.screen).toBe('form');
    expect(s.timer.status).toBe('paused');
    expect(s.timer.deadline).toBeNull();
    expect(s.timer.remainingMs).toBe(DURATION - 60_000);
  });

  it('ditolak bila belum di Soal 8 atau Soal 8 belum dijawab', () => {
    const early = answered(3);
    expect(run(early, { type: 'FINISH', now: T0 + 2000 })).toBe(early);
    let atEight = running();
    for (let i = 0; i < 7; i++) atEight = answerAndNext(atEight, 'visual');
    expect(atEight.currentIndex).toBe(7);
    expect(run(atEight, { type: 'FINISH', now: T0 + 2000 })).toBe(atEight);
  });

  it('klik ganda "Lihat Hasil" tidak berefek kedua kali', () => {
    const once = run(allAnswered(), { type: 'FINISH', now: T0 + 1000 });
    expect(run(once, { type: 'FINISH', now: T0 + 1001 })).toBe(once);
  });
});

describe('BACK_TO_QUIZ (AC-16, TM-03)', () => {
  it('kembali ke Soal 8 dan timer melanjutkan dari sisa terakhir', () => {
    const paused = run(allAnswered(), { type: 'FINISH', now: T0 + 60_000 });
    const draft = { name: 'Bu', email: 'bu@' };
    const back = run(paused, { type: 'BACK_TO_QUIZ', draft, now: T0 + 500_000 });
    expect(back.screen).toBe('quiz');
    expect(back.currentIndex).toBe(7);
    expect(back.timer.status).toBe('running');
    // Waktu di form tidak mengurangi sisa: sisa tetap 120 detik dari saat kembali.
    expect(back.timer.deadline).toBe(T0 + 500_000 + (DURATION - 60_000));
    expect(back.userDraft).toEqual(draft);
    expect(back.answers[7]).not.toBeNull();
  });

  it('ditolak setelah waktu habis (TO-06)', () => {
    const expired = run(answered(2), { type: 'TIME_UP', now: DEADLINE });
    expect(expired.screen).toBe('form');
    expect(run(expired, { type: 'BACK_TO_QUIZ', draft: { name: '', email: '' }, now: DEADLINE + 1 })).toBe(expired);
  });

  it('ditolak di luar layar form', () => {
    const s = running();
    expect(run(s, { type: 'BACK_TO_QUIZ', draft: { name: '', email: '' }, now: T0 })).toBe(s);
  });
});

describe('waktu habis (PRD 11.2)', () => {
  it('TIME_UP sebelum deadline diabaikan', () => {
    const s = answered(2);
    expect(run(s, { type: 'TIME_UP', now: DEADLINE - 1 })).toBe(s);
  });

  it('N >= 1: timer expired dan layar otomatis pindah ke form (TO-04)', () => {
    const s = run(answered(3), { type: 'TIME_UP', now: DEADLINE });
    expect(s.screen).toBe('form');
    expect(s.timer).toEqual({ status: 'expired', deadline: null, remainingMs: 0 });
  });

  it('soal kosong tetap kosong dan tidak diisi otomatis (TO-03)', () => {
    const s = run(answered(3), { type: 'TIME_UP', now: DEADLINE });
    expect(s.answers.slice(0, 3).every((a) => a !== null)).toBe(true);
    expect(s.answers.slice(3)).toEqual(Array(5).fill(null));
  });

  it('N = 0: timer expired tetapi layar tetap kuis (dialog Ulangi Kuis, TO-07)', () => {
    const s = run(running(), { type: 'TIME_UP', now: DEADLINE });
    expect(s.screen).toBe('quiz');
    expect(s.timer.status).toBe('expired');
  });

  it('idempoten: TIME_UP kedua tidak mengubah state', () => {
    const once = run(answered(2), { type: 'TIME_UP', now: DEADLINE });
    expect(run(once, { type: 'TIME_UP', now: DEADLINE + 10 })).toBe(once);
  });

  it('jawaban yang dipilih sebelum waktu habis tetap dihitung (TO-02)', () => {
    let s = answered(2); // Soal 2 sudah dipilih, belum menekan Lanjut
    s = run(s, { type: 'TIME_UP', now: DEADLINE });
    expect(s.answers[1]).not.toBeNull();
    expect(s.screen).toBe('form');
  });

  it('kuis terkunci setelah waktu habis (TO-01)', () => {
    const expired = run(running(), { type: 'TIME_UP', now: DEADLINE }); // N = 0, tetap di layar kuis
    expect(run(expired, { type: 'SELECT_ANSWER', optionId: optionId(0, 'visual'), now: DEADLINE + 1 })).toBe(expired);
    expect(run(expired, { type: 'NEXT', now: DEADLINE + 1 })).toBe(expired);
    expect(run(expired, { type: 'PREV', now: DEADLINE + 1 })).toBe(expired);
    expect(run(expired, { type: 'FINISH', now: DEADLINE + 1 })).toBe(expired);
  });

  it('TIME_UP tidak terjadi setelah "Lihat Hasil" (TO-08): timer sudah dijeda', () => {
    const paused = run(allAnswered(), { type: 'FINISH', now: T0 + 1000 });
    expect(run(paused, { type: 'TIME_UP', now: DEADLINE + 10_000 })).toBe(paused);
  });
});

describe('penjaga waktu nyata: klik tepat setelah deadline (PRD 14.3, AD-06)', () => {
  it('SELECT_ANSWER setelah deadline diabaikan dan memicu waktu habis', () => {
    const s = run(answered(2), { type: 'SELECT_ANSWER', optionId: optionId(1, 'kinestetik'), now: DEADLINE });
    expect(s.timer.status).toBe('expired');
    expect(s.screen).toBe('form');
    // jawaban Soal 2 tetap yang lama (visual), bukan yang baru
    expect(s.answers[1]).toBe(optionId(1, 'visual'));
  });

  it('NEXT setelah deadline: jawaban yang sudah ada tetap dihitung, tidak maju soal', () => {
    const before = answered(2);
    const s = run(before, { type: 'NEXT', now: DEADLINE + 5 });
    expect(s.timer.status).toBe('expired');
    expect(s.currentIndex).toBe(before.currentIndex);
    expect(s.answers).toEqual(before.answers);
  });

  it('FINISH setelah deadline menjadi alur waktu habis, bukan jeda biasa', () => {
    const s = run(allAnswered(), { type: 'FINISH', now: DEADLINE });
    expect(s.timer.status).toBe('expired');
    expect(s.screen).toBe('form');
  });

  it('satu milidetik sebelum deadline masih diproses', () => {
    const s = run(running(), { type: 'SELECT_ANSWER', optionId: optionId(0, 'visual'), now: DEADLINE - 1 });
    expect(s.answers[0]).not.toBeNull();
    expect(s.timer.status).toBe('running');
  });
});

describe('form dan hasil (AC-24 sampai AC-27)', () => {
  const atForm = () => run(allAnswered(), { type: 'FINISH', now: T0 + 1000 });
  const valid = { name: '  Budi ', email: 'budi@email.com' };

  it('SAVE_DRAFT menyimpan isian sementara', () => {
    const s = run(atForm(), { type: 'SAVE_DRAFT', draft: { name: 'Bu', email: '' } });
    expect(s.userDraft).toEqual({ name: 'Bu', email: '' });
  });

  it('SUBMIT_USER valid: layar hasil, nama di-trim', () => {
    const s = run(atForm(), { type: 'SUBMIT_USER', user: valid });
    expect(s.screen).toBe('result');
    expect(s.user).toEqual({ name: 'Budi', email: 'budi@email.com' });
  });

  it('SUBMIT_USER tidak valid ditolak: hasil tidak pernah tampil', () => {
    const form = atForm();
    expect(run(form, { type: 'SUBMIT_USER', user: { name: '', email: 'budi@email.com' } })).toBe(form);
    expect(run(form, { type: 'SUBMIT_USER', user: { name: 'Budi', email: 'salah' } })).toBe(form);
    expect(run(form, { type: 'SUBMIT_USER', user: { name: '12', email: 'budi@email.com' } })).toBe(form);
  });

  it('SUBMIT_USER hanya dari layar form', () => {
    const s = running();
    expect(run(s, { type: 'SUBMIT_USER', user: valid })).toBe(s);
    const landing = createInitialState();
    expect(run(landing, { type: 'SUBMIT_USER', user: valid })).toBe(landing);
  });

  it('setelah waktu habis nama dan email tetap wajib sebelum hasil (TO-05)', () => {
    const form = run(answered(2), { type: 'TIME_UP', now: DEADLINE });
    expect(run(form, { type: 'SUBMIT_USER', user: { name: '', email: '' } })).toBe(form);
    expect(run(form, { type: 'SUBMIT_USER', user: valid }).screen).toBe('result');
  });

  it('klik ganda "Tampilkan Hasil" tidak berefek kedua kali', () => {
    const result = run(atForm(), { type: 'SUBMIT_USER', user: valid });
    expect(run(result, { type: 'SUBMIT_USER', user: valid })).toBe(result);
  });
});

describe('RESET (AC-36)', () => {
  it('menghapus jawaban, nama, email, draf, dan timer', () => {
    let s = run(allAnswered(), { type: 'FINISH', now: T0 + 1000 }, { type: 'SUBMIT_USER', user: { name: 'Budi', email: 'b@e.co' } });
    s = run(s, { type: 'RESET' });
    expect(s).toEqual(createInitialState());
  });

  it('kuis berikutnya dimulai tanpa sisa data', () => {
    let s = run(answered(5), { type: 'TIME_UP', now: DEADLINE }, { type: 'RESET' }, { type: 'START_QUIZ' });
    expect(s.answers).toEqual(Array(8).fill(null));
    expect(s.timer.status).toBe('idle');
    expect(getSecondsLeft(s.timer, 0)).toBe(180);
    s = run(s, { type: 'BEGIN_TIMER', now: T0 + 9_000_000 });
    expect(s.timer.deadline).toBe(T0 + 9_000_000 + DURATION);
  });

  it('RESET dari dialog waktu habis N = 0 kembali ke landing', () => {
    const s = run(running(), { type: 'TIME_UP', now: DEADLINE }, { type: 'RESET' });
    expect(s.screen).toBe('landing');
  });
});

describe('getRemainingMs dan getSecondsLeft', () => {
  it('berjalan: dihitung dari deadline', () => {
    const s = running();
    expect(getRemainingMs(s.timer, T0 + 30_000)).toBe(150_000);
    expect(getSecondsLeft(s.timer, T0 + 30_500)).toBe(150); // 149,5 detik dibulatkan ke atas
  });

  it('tidak pernah negatif', () => {
    expect(getRemainingMs(running().timer, DEADLINE + 9999)).toBe(0);
  });

  it('idle, dijeda, dan habis memakai remainingMs', () => {
    expect(getSecondsLeft(createInitialState().timer, T0)).toBe(180);
    const paused = run(allAnswered(), { type: 'FINISH', now: T0 + 70_000 });
    expect(getSecondsLeft(paused.timer, T0 + 99_999_999)).toBe(110);
    const expired = run(running(), { type: 'TIME_UP', now: DEADLINE });
    expect(getSecondsLeft(expired.timer, DEADLINE)).toBe(0);
  });
});

describe('alur penuh lewat reducer (tanpa UI)', () => {
  it('landing, 8 soal, form, hasil, ulang', () => {
    let s = run(createInitialState(), { type: 'START_QUIZ' }, { type: 'BEGIN_TIMER', now: T0 });
    for (let i = 0; i < 8; i++) s = answerAndNext(s, i % 2 ? 'auditori' : 'visual', T0 + (i + 1) * 5000);
    s = run(s, { type: 'FINISH', now: T0 + 50_000 });
    expect(s.screen).toBe('form');
    s = run(s, { type: 'SUBMIT_USER', user: { name: 'Sari', email: 'sari@kampus.ac.id' } });
    expect(s.screen).toBe('result');
    expect(s.answers.every((a) => a !== null)).toBe(true);
    expect(run(s, { type: 'RESET' }).screen).toBe('landing');
  });
});
