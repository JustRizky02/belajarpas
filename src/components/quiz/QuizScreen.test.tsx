import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../../App';

const start = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Mulai Kuis' }));
};

describe('layar kuis (tahap 6)', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => vi.useRealTimers());

  const setup = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

  it('kartu pengantar: timer 03:00 belum berjalan, soal terkunci (AC-14)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    expect(screen.getByText(/Kamu punya 3 menit untuk menjawab 8 soal/)).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent('03:00');
    act(() => void vi.advanceTimersByTime(5000));
    expect(screen.getByRole('timer')).toHaveTextContent('03:00');
    screen.getAllByRole('radio', { hidden: true }).forEach((r) => expect(r).toBeDisabled());
  });

  it('setelah Mulai timer berkurang dan Lanjut nonaktif sampai memilih (AC-10, AC-15)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    act(() => void vi.advanceTimersByTime(10_000));
    expect(screen.getByRole('timer')).toHaveTextContent('02:5');
    expect(screen.getByRole('button', { name: 'Kembali' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Lanjut' }));
    expect(screen.getByText('Pilih salah satu jawaban dulu ya.')).toBeInTheDocument();
    expect(screen.getByText('Soal 1 dari 8')).toBeInTheDocument();
    await user.click(screen.getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Lanjut' }));
    expect(screen.getByText('Soal 2 dari 8')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Kembali' }));
    expect(screen.getAllByRole('radio')[0]).toBeChecked();
  });

  it('fase peringatan: ikon dan teks, bukan hanya warna (AC-17)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    act(() => void vi.advanceTimersByTime(151_000));
    expect(screen.getByText('Waktu hampir habis')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-timer')).toHaveAttribute('data-phase', 'warning');
  });

  it('pengumuman pembaca layar hanya di 60 dtk, 30 dtk, dan habis (AC-23)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    const live = screen.getByTestId('timer-announcer');
    act(() => void vi.advanceTimersByTime(30_000));
    expect(live).toHaveTextContent('');
    act(() => void vi.advanceTimersByTime(90_000));
    expect(live).toHaveTextContent('Sisa waktu 60 detik.');
    act(() => void vi.advanceTimersByTime(30_000));
    expect(live).toHaveTextContent('Sisa waktu 30 detik.');
  });

  it('waktu habis dengan jawaban: otomatis ke form (AC-19, AC-21)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    await user.click(screen.getAllByRole('radio')[0]);
    act(() => void vi.advanceTimersByTime(181_000));
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Satu langkah lagi' })).toHaveFocus();
    expect(screen.getByRole('alert')).toHaveTextContent('Waktu habis! Kamu menjawab 1 dari 8 soal. Isi data untuk melihat hasil.');
    expect(screen.queryByRole('button', { name: 'Kembali' })).not.toBeInTheDocument();
  });

  it('waktu habis tanpa jawaban: dialog Ulangi Kuis kembali ke landing (AC-20)', async () => {
    const user = setup();
    render(<App />);
    await start(user);
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    act(() => void vi.advanceTimersByTime(181_000));
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Waktu habis sebelum ada soal yang kamu jawab');
    expect(screen.getByRole('button', { name: 'Ulangi Kuis' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Ulangi Kuis' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Belajar Nggak Efektif?');
  });
});
