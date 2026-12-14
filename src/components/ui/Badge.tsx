import type { ReactNode } from 'react';

export type BadgeTone = 'sun' | 'mint' | 'lilac';

const TONES: Record<BadgeTone, string> = {
  sun: 'bg-sun text-sun-ink',
  mint: 'bg-mint text-brand-dark',
  lilac: 'bg-lilac text-lilac-ink',
};

export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${TONES[tone]}`}>
      {children}
    </span>
  );
}
