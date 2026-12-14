/** Mengubah detik menjadi "mm:ss". Menit boleh melebihi 59. */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/** Sisa milidetik menjadi detik tampilan (dibulatkan ke atas, "00:00" hanya saat benar-benar habis). */
export function msToSecondsLeft(ms: number): number {
  return Math.max(0, Math.ceil(ms / 1000));
}

/** Waktu terpakai (detik) dari sisa waktu (PRD TM-08). */
export function getElapsedSeconds(remainingMs: number, durationSeconds: number): number {
  const elapsed = durationSeconds - msToSecondsLeft(remainingMs);
  return Math.min(durationSeconds, Math.max(0, elapsed));
}

const percentFormatter = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 });

/** Contoh: 37.5 menjadi "37,5%", 50 menjadi "50%". */
export function formatPercent(value: number): string {
  return `${percentFormatter.format(value)}%`;
}
