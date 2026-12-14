import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QUESTIONS } from '../../data/questions';
import { AnswerOption } from './AnswerOption';
import { QuizPreviewCard } from './QuizPreviewCard';
import { QuizProgress } from './QuizProgress';

describe('QuizProgress (AC-09)', () => {
  it('Soal 3: teks, persentase 37%, dan progress bar', () => {
    render(<QuizProgress questionIndex={2} />);
    expect(screen.getByText('Soal 3 dari 8')).toBeInTheDocument();
    expect(screen.getByText('37%')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '37');
  });

  it('Soal 8 menampilkan 100%', () => {
    render(<QuizProgress questionIndex={7} />);
    expect(screen.getByText('Soal 8 dari 8')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
});

describe('AnswerOption interaktif', () => {
  it('radio native: terpilih sesuai props dan memanggil onSelect', async () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <AnswerOption name="q1" value="q1-a" text="Opsi A" checked={false} onSelect={onSelect} />,
    );
    const radio = screen.getByRole('radio', { name: 'Opsi A' });
    expect(radio).not.toBeChecked();
    await userEvent.click(radio);
    expect(onSelect).toHaveBeenCalledWith('q1-a');
    rerender(<AnswerOption name="q1" value="q1-a" text="Opsi A" checked onSelect={onSelect} />);
    expect(screen.getByRole('radio', { name: 'Opsi A' })).toBeChecked();
  });

  it('disabled tidak bisa dipilih', async () => {
    const onSelect = vi.fn();
    render(<AnswerOption name="q1" value="q1-a" text="Opsi A" checked={false} disabled onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Opsi A' }));
    expect(onSelect).not.toHaveBeenCalled();
  });
});

describe('QuizPreviewCard (AC-05)', () => {
  it('menampilkan Soal 3 identik dengan kuis, 37%, tanpa timer', () => {
    const { container } = render(<QuizPreviewCard />);
    const q3 = QUESTIONS[2];
    expect(container.textContent).toContain('Soal 3 dari 8');
    expect(container.textContent).toContain('37%');
    expect(container.textContent).toContain(q3.text);
    q3.options.forEach((o) => expect(container.textContent).toContain(o.text));
    expect(container.textContent).not.toMatch(/\d\d:\d\d/);
  });

  it('opsi kedua tampil terpilih, lainnya tidak', () => {
    const { container } = render(<QuizPreviewCard />);
    const flags = [...container.querySelectorAll('[data-selected]')].map((el) => el.getAttribute('data-selected'));
    expect(flags).toEqual(['false', 'true', 'false']);
  });

  it('tersembunyi dari pembaca layar dan tidak interaktif', () => {
    const { container } = render(<QuizPreviewCard />);
    const card = container.firstElementChild as HTMLElement;
    expect(card).toHaveAttribute('aria-hidden', 'true');
    expect(card).toHaveAttribute('inert');
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });
});
