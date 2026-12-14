import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Container } from './Container';

type Tone = 'white' | 'mist' | 'mint' | 'brand';

const TONES: Record<Tone, string> = {
  white: 'bg-white',
  mist: 'bg-mist',
  mint: 'bg-mint',
  brand: 'bg-brand',
};

interface SectionProps {
  tone?: Tone;
  labelledBy: string;
  children: ReactNode;
}

export function Section({ tone = 'white', labelledBy, children }: SectionProps) {
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section aria-labelledby={labelledBy} className={`${TONES[tone]} py-16 md:py-24`}>
      <Container>
        <div ref={reveal.ref} className={reveal.className}>
          {children}
        </div>
      </Container>
    </section>
  );
}
