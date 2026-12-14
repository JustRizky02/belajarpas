import { useEffect, useRef, useState } from 'react';
import { ANNOUNCE_AT_SECONDS, QUIZ_DURATION_SECONDS, TOTAL_QUESTIONS } from '../../config';
import { useCountdown } from '../../hooks/useCountdown';
import { useFocusOnMount } from '../../hooks/useFocusOnMount';
import type { useQuizSession } from '../../hooks/useQuizSession';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { AnswerOption } from './AnswerOption';
import { QuizProgress } from './QuizProgress';
import { QuizTimer } from './QuizTimer';

type Session = ReturnType<typeof useQuizSession>;

const MINUTES = QUIZ_DURATION_SECONDS / 60;

/** Kartu pengantar aturan waktu (TM-02). Timer baru berjalan setelah "Mulai". */
function IntroCard({ onBegin }: { onBegin: () => void }) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  return (
    <Card className="border-brand/30 bg-mint p-5 sm:p-6" role="region" aria-labelledby="intro-title">
      <h1 id="intro-title" ref={headingRef} tabIndex={-1} className="font-heading text-xl font-bold text-brand-deep outline-none">
        Sebelum mulai
      </h1>
      <p className="mt-2 text-sm text-brand-deep sm:text-base">
        Kamu punya {MINUTES} menit untuk menjawab {TOTAL_QUESTIONS} soal. Jawab sesuai kebiasaanmu, tidak ada jawaban
        benar atau salah.
      </p>
      <div className="mt-4">
        <Button fullWidth onClick={onBegin}>
          Mulai
        </Button>
      </div>
    </Card>
  );
}

/** Dialog saat waktu habis dan belum ada soal terjawab (TO-07). */
function EmptyTimeUpDialog({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.querySelector('button')?.focus(), []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="timeup-title"
        aria-describedby="timeup-desc"
        ref={ref}
        className="w-full max-w-sm rounded-card bg-white p-6 shadow-lg"
      >
        <h2 id="timeup-title" className="font-heading text-xl font-bold">
          Waktu habis
        </h2>
        <p id="timeup-desc" className="mt-2 text-sm text-ink/80">
          Waktu habis sebelum ada soal yang kamu jawab, jadi hasil belum bisa dibuat.
        </p>
        <Button fullWidth className="mt-5" onClick={onReset}>
          Ulangi Kuis
        </Button>
      </div>
    </div>
  );
}

export function QuizScreen({ session }: { session: Session }) {
  const { state, currentQuestion, selectedOptionId, isLastQuestion, isExpired, canGoBack, canAdvance } = session;
  const idle = state.timer.status === 'idle';
  const secondsLeft = useCountdown(state.timer, session.timeUp);
  const [hint, setHint] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const announced = useRef(new Set<string>());
  const questionRef = useRef<HTMLParagraphElement>(null);
  const prevIndex = useRef(state.currentIndex);

  // Pengumuman pembaca layar hanya pada 60 dtk, 30 dtk, dan waktu habis (TM-09).
  useEffect(() => {
    if (state.timer.status === 'idle') {
      announced.current.clear();
      return;
    }
    const mark = (key: string, text: string) => {
      if (announced.current.has(key)) return;
      announced.current.add(key);
      setAnnouncement(text);
    };
    if (isExpired) {
      mark('expired', 'Waktu habis.');
      return;
    }
    if (state.timer.status !== 'running') return;
    if (secondsLeft <= 0) return;
    const crossed = ANNOUNCE_AT_SECONDS.filter((t) => secondsLeft <= t);
    if (crossed.length === 0) return;
    // Tab yang kembali setelah lama hanya mengumumkan ambang terkecil yang terlewati.
    const fresh = crossed.filter((t) => !announced.current.has(String(t)));
    if (fresh.length === 0) return;
    crossed.forEach((t) => announced.current.add(String(t)));
    setAnnouncement(`Sisa waktu ${Math.min(...crossed)} detik.`);
  }, [secondsLeft, state.timer.status, isExpired]);

  // Pindah soal: fokus ke teks soal dan umumkan posisi (progres dan pergantian soal).
  useEffect(() => {
    if (prevIndex.current !== state.currentIndex) {
      prevIndex.current = state.currentIndex;
      questionRef.current?.focus({ preventScroll: true });
      setHint(false);
    }
  }, [state.currentIndex]);

  const handleSelect = (id: string) => {
    setHint(false);
    session.selectAnswer(id);
  };

  const handleAdvance = () => {
    if (isLastQuestion) session.finish();
    else session.next();
  };

  const locked = idle || isExpired;
  const showEmptyDialog = isExpired && session.answeredCount === 0;

  return (
    <Container className="py-6 sm:py-10">
      <div className="mx-auto max-w-[720px] space-y-4">
        {idle && <IntroCard onBegin={session.beginTimer} />}

        <Card
          inert={locked || undefined}
          className={`p-5 sm:p-6 ${idle ? 'opacity-60' : ''}`}
          aria-hidden={showEmptyDialog || undefined}
        >
          <div className="mb-4 flex justify-end">
            <QuizTimer secondsLeft={secondsLeft} expired={isExpired} />
          </div>
          <QuizProgress questionIndex={state.currentIndex} />

          <div key={currentQuestion.id} className="quiz-step">
            <h2
              ref={questionRef}
              tabIndex={-1}
              className="mt-5 font-heading text-lg font-medium leading-snug text-ink outline-none sm:text-xl"
            >
              <span className="sr-only">{`Soal ${state.currentIndex + 1} dari ${TOTAL_QUESTIONS}. `}</span>
              {currentQuestion.text}
            </h2>
            <div role="radiogroup" aria-label="Pilihan jawaban" className="mt-4 space-y-2.5">
              {currentQuestion.options.map((option) => (
                <AnswerOption
                  key={option.id}
                  name={currentQuestion.id}
                  value={option.id}
                  text={option.text}
                  checked={selectedOptionId === option.id}
                  disabled={locked}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>

          <p role="status" className="mt-3 min-h-5 text-sm font-medium text-warn">
            {hint ? 'Pilih salah satu jawaban dulu ya.' : ''}
          </p>

          <div className="mt-2 flex gap-3">
            <Button variant="secondary" disabled={!canGoBack} onClick={session.prev}>
              Kembali
            </Button>
            <Button
              className="flex-1"
              softDisabled={!canAdvance}
              onSoftDisabledClick={() => !locked && setHint(true)}
              onClick={handleAdvance}
            >
              {isLastQuestion ? 'Lihat Hasil' : 'Lanjut'}
            </Button>
          </div>
        </Card>
      </div>

      <div className="sr-only" role="status" aria-live="polite" data-testid="timer-announcer">
        {announcement}
      </div>

      {showEmptyDialog && <EmptyTimeUpDialog onReset={session.reset} />}
    </Container>
  );
}
