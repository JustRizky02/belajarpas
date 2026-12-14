interface ProgressBarProps {
  /** 0 sampai 100 */
  value: number;
  label: string;
  /** Warna isi, default hijau utama */
  fillClassName?: string;
}

export function ProgressBar({ value, label, fillClassName = 'bg-brand' }: ProgressBarProps) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safe)}
      className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
    >
      <div className={`h-full rounded-full transition-[width] duration-500 ease-out ${fillClassName}`} style={{ width: `${safe}%` }} />
    </div>
  );
}
