import type { ReactNode } from 'react';

interface SectionTitleProps {
  id: string;
  tone?: 'dark' | 'deep' | 'light';
  className?: string;
  children: ReactNode;
}

const TONES = { dark: 'text-ink', deep: 'text-brand-deep', light: 'text-white' } as const;

export function SectionTitle({ id, tone = 'dark', className = '', children }: SectionTitleProps) {
  return (
    <h2 id={id} className={`font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${TONES[tone]} ${className}`}>
      {children}
    </h2>
  );
}
