import { WARNING_THRESHOLD_SECONDS } from '../../config';
import { formatClock } from '../../lib/time';
import { ClockIcon } from '../ui/icons';

interface QuizTimerProps {
  secondsLeft: number;
  /** Timer belum berjalan / sudah habis: tidak ada fase peringatan. */
  expired?: boolean;
}

/**
 * Hitung mundur mm:ss (TM-06). Pada sisa <= 30 detik gaya berubah: warna peringatan, ikon jam,
 * dan teks "Waktu hampir habis" (TM-07), jadi tidak hanya bergantung pada warna.
 * Elemen ini sengaja tanpa aria-live; pengumuman ditangani terpisah (TM-09).
 */
export function QuizTimer({ secondsLeft, expired = false }: QuizTimerProps) {
  const warning = secondsLeft <= WARNING_THRESHOLD_SECONDS && secondsLeft > 0;
  const label = expired || secondsLeft === 0 ? 'Waktu habis' : warning ? 'Waktu hampir habis' : null;
  const tone = warning || expired || secondsLeft === 0 ? 'bg-warn-soft text-warn border-warn' : 'bg-mist text-ink border-ink/10';

  return (
    <div
      data-testid="quiz-timer"
      data-phase={warning ? 'warning' : 'normal'}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold tabular-nums transition-colors ${tone}`}
    >
      {(warning || expired || secondsLeft === 0) && <ClockIcon className="h-4 w-4" />}
      <span role="timer" aria-label={`Sisa waktu ${formatClock(secondsLeft)}`}>
        {formatClock(secondsLeft)}
      </span>
      {label && <span className="text-xs font-medium">{label}</span>}
    </div>
  );
}
