import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'white' | 'cream';
}

export function Card({ tone = 'white', className = '', ...rest }: CardProps) {
  const bg = tone === 'cream' ? 'bg-cream' : 'bg-white';
  return <div className={`rounded-card border border-ink/10 ${bg} ${className}`} {...rest} />;
}
