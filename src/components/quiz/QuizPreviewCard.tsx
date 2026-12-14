import { QUESTIONS } from '../../data/questions';
import { Card } from '../ui/Card';
import { AnswerOption } from './AnswerOption';
import { QuizProgress } from './QuizProgress';

/** Indeks Soal 3, soal yang tampil pada desain referensi. */
const PREVIEW_INDEX = 2;
/** Opsi kedua tampil terpilih pada desain referensi. */
const PREVIEW_SELECTED = 1;

/**
 * Ilustrasi statis kartu kuis di hero (PRD 7.1). Mengambil Soal 3 dan komponen yang sama
 * dengan kuis sebenarnya, sehingga tampilannya tidak bisa menyimpang dari kuis.
 * Tidak interaktif dan disembunyikan dari pembaca layar.
 */
export function QuizPreviewCard() {
  const question = QUESTIONS[PREVIEW_INDEX];
  return (
    <Card aria-hidden="true" inert className="p-5 sm:p-6">
      <QuizProgress questionIndex={PREVIEW_INDEX} />
      <p className="mt-5 font-heading text-lg font-medium leading-snug text-ink sm:text-xl">{question.text}</p>
      <div className="mt-4 space-y-2.5">
        {question.options.map((option, i) => (
          <AnswerOption key={option.id} variant="static" text={option.text} selected={i === PREVIEW_SELECTED} />
        ))}
      </div>
    </Card>
  );
}
