import { TOTAL_QUESTIONS } from '../../config';
import { getProgressPercent } from '../../lib/scoring';
import { ProgressBar } from '../ui/ProgressBar';

interface QuizProgressProps {
  /** Indeks soal, 0 sampai 7 */
  questionIndex: number;
  total?: number;
}

/** Teks "Soal X dari 8", persentase (dibulatkan ke bawah), dan progress bar (FR-09). */
export function QuizProgress({ questionIndex, total = TOTAL_QUESTIONS }: QuizProgressProps) {
  const percent = getProgressPercent(questionIndex, total);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/70">
        <span>
          Soal {questionIndex + 1} dari {total}
        </span>
        <span>{percent}%</span>
      </div>
      <ProgressBar value={percent} label={`Progres kuis: soal ${questionIndex + 1} dari ${total}`} />
    </div>
  );
}
