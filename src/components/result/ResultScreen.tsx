import { useMemo } from 'react';
import { QUIZ_DURATION_SECONDS, TOTAL_QUESTIONS } from '../../config';
import { LEARNING_STYLES, STYLE_ORDER } from '../../data/learningStyles';
import { useFocusOnMount } from '../../hooks/useFocusOnMount';
import type { useQuizSession } from '../../hooks/useQuizSession';
import { getResultContent } from '../../lib/resultContent';
import { calculateScores, getResult } from '../../lib/scoring';
import { formatClock, formatPercent, getElapsedSeconds } from '../../lib/time';
import type { StyleId } from '../../types/quiz';
import { Container } from '../layout/Container';
import { Badge, type BadgeTone } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

type Session = ReturnType<typeof useQuizSession>;

const TONE: Record<StyleId, BadgeTone> = { visual: 'mint', auditori: 'sun', kinestetik: 'lilac' };
const FILL: Record<StyleId, string> = { visual: 'bg-brand', auditori: 'bg-amber-500', kinestetik: 'bg-indigo-500' };

/** Halaman hasil (PRD Bagian 13). Skor dihitung ulang dari jawaban final. */
export function ResultScreen({ session }: { session: Session }) {
  const { state, isExpired } = session;
  const headingRef = useFocusOnMount<HTMLHeadingElement>();

  const result = useMemo(() => getResult(calculateScores(state.answers)), [state.answers]);
  if (!result || !state.user) return null;

  const content = getResultContent(result);
  const n = result.answeredCount;
  const grouped = content.groups.length > 1;
  const elapsed = isExpired ? QUIZ_DURATION_SECONDS : getElapsedSeconds(state.timer.remainingMs, QUIZ_DURATION_SECONDS);

  return (
    <Container className="py-6 sm:py-10">
      <div className="mx-auto max-w-[720px]">
        <Card className="space-y-7 p-5 sm:p-8">
          <header>
            <p className="text-sm font-medium text-ink/70">Hasil untuk {state.user.name}</p>
            <h1 ref={headingRef} tabIndex={-1} className="mt-1 font-heading text-3xl font-bold outline-none">
              {content.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-2">
              {content.groups.map((g) => (
                <Badge key={g.id} tone={TONE[g.id]}>
                  {g.label}
                </Badge>
              ))}
            </div>
            <p className="mt-4 text-base leading-relaxed text-ink/85">{content.description}</p>
          </header>

          <section aria-labelledby="karakteristik">
            <h2 id="karakteristik" className="font-heading text-xl font-bold">
              Karakteristik
            </h2>
            {content.groups.map((g) => (
              <div key={g.id} className="mt-3">
                {grouped && <h3 className="text-sm font-semibold text-brand-deep">{g.label}</h3>}
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                  {g.characteristics.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="tips">
            <h2 id="tips" className="font-heading text-xl font-bold">
              Tips belajar
            </h2>
            {content.groups.map((g) => (
              <div key={g.id} className="mt-3">
                {grouped && <h3 className="text-sm font-semibold text-brand-deep">{g.label}</h3>}
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                  {g.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="rincian">
            <h2 id="rincian" className="font-heading text-xl font-bold">
              Rincian skor
            </h2>
            <div className="mt-3 space-y-3">
              {STYLE_ORDER.map((id) => (
                <div key={id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium">{LEARNING_STYLES[id].label}</span>
                    <span className="text-ink/70">
                      {result.scores[id]} dari {n} jawaban · {formatPercent(result.percentages[id])}
                    </span>
                  </div>
                  <ProgressBar
                    value={result.percentages[id]}
                    label={`${LEARNING_STYLES[id].label}: ${result.scores[id]} dari ${n} jawaban`}
                    fillClassName={FILL[id]}
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-2 text-sm text-ink/80">
            <p>
              {isExpired
                ? `Waktu habis (${formatClock(QUIZ_DURATION_SECONDS)})`
                : `Waktu pengerjaan: ${formatClock(elapsed)} dari ${formatClock(QUIZ_DURATION_SECONDS)}`}
            </p>
            {n < TOTAL_QUESTIONS && (
              <p className="rounded-xl bg-sun px-4 py-3 text-sun-ink">
                Kamu menjawab {n} dari {TOTAL_QUESTIONS} soal, jadi hasil ini kurang lengkap. Coba ulangi kuis untuk hasil
                yang lebih akurat.
              </p>
            )}
            <p>
              Ini adalah kecenderungan berdasarkan jawabanmu, bukan diagnosis. Kamu tetap bisa memadukan berbagai cara
              belajar.
            </p>
          </div>

          <Button fullWidth onClick={session.reset}>
            Ulangi Kuis
          </Button>
        </Card>
      </div>
    </Container>
  );
}
