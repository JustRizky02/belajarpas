import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LANDING } from '../data/landingContent';
import { LEARNING_STYLES, STYLE_ORDER } from '../data/learningStyles';
import { LandingPage } from './LandingPage';

describe('LandingPage (AC-01)', () => {
  it('memuat judul hero, badge, paragraf, dan catatan', () => {
    render(<LandingPage onStart={() => {}} />);
    expect(screen.getByRole('heading', { level: 1, name: LANDING.hero.title })).toBeInTheDocument();
    expect(screen.getByText(LANDING.hero.badge)).toBeInTheDocument();
    expect(screen.getByText(LANDING.hero.paragraph)).toBeInTheDocument();
    expect(screen.getByText(LANDING.hero.note)).toBeInTheDocument();
  });

  it('memuat lima section dengan judul h2 sesuai desain', () => {
    render(<LandingPage onStart={() => {}} />);
    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toEqual([
      LANDING.problem.title,
      LANDING.benefits.title,
      LANDING.howItWorks.title,
      LANDING.styles.title,
      LANDING.finalCta.title,
    ]);
  });

  it('masalah: 3 kartu, manfaat: 4 kartu, cara kerja: 3 langkah berurutan', () => {
    render(<LandingPage onStart={() => {}} />);
    LANDING.problem.cards.forEach((c) => expect(screen.getByRole('heading', { name: c.title })).toBeInTheDocument());
    LANDING.benefits.cards.forEach((c) => expect(screen.getByRole('heading', { name: c.title })).toBeInTheDocument());
    expect(screen.getAllByRole('listitem').length).toBe(LANDING.benefits.cards.length + LANDING.howItWorks.steps.length);
    const ordered = document.querySelector('ol')!;
    expect(within(ordered).getAllByRole('listitem')).toHaveLength(3);
    LANDING.howItWorks.steps.forEach((s) => expect(within(ordered).getByText(s.title)).toBeInTheDocument());
  });

  it('"Kamu yang mana?": tiga gaya dengan ringkasan', () => {
    render(<LandingPage onStart={() => {}} />);
    STYLE_ORDER.forEach((id) => {
      expect(screen.getByText(LEARNING_STYLES[id].label)).toBeInTheDocument();
      expect(screen.getByText(LEARNING_STYLES[id].summary)).toBeInTheDocument();
    });
  });

  it('kartu pratinjau tidak dihitung sebagai tombol atau pilihan', () => {
    render(<LandingPage onStart={() => {}} />);
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });
});

describe('tombol Mulai Kuis pada landing (FR-02, AC-03)', () => {
  it('kedua tombol "Mulai Kuis Sekarang" memanggil onStart yang sama', async () => {
    const onStart = vi.fn();
    render(<LandingPage onStart={onStart} />);
    const buttons = screen.getAllByRole('button', { name: LANDING.hero.cta });
    expect(buttons).toHaveLength(2);
    for (const b of buttons) await userEvent.click(b);
    expect(onStart).toHaveBeenCalledTimes(2);
  });
});
