import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Navbar } from './Navbar';

describe('Navbar mode active (landing)', () => {
  it('tombol "Mulai Kuis" aktif dan memanggil onStart', async () => {
    const onStart = vi.fn();
    render(<Navbar mode="active" onStart={onStart} />);
    await userEvent.click(screen.getByRole('button', { name: 'Mulai Kuis' }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('logo menggulir ke atas (AC-04)', async () => {
    render(<Navbar mode="active" onStart={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /BelajarPas, kembali ke atas/ }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });
});

describe('Navbar mode locked (kuis, form, hasil; FR-05)', () => {
  it('tombol "Mulai Kuis" nonaktif dan tidak memanggil onStart', async () => {
    const onStart = vi.fn();
    render(<Navbar mode="locked" onStart={onStart} />);
    const cta = screen.getByRole('button', { name: 'Mulai Kuis' });
    expect(cta).toBeDisabled();
    await userEvent.click(cta);
    expect(onStart).not.toHaveBeenCalled();
  });

  it('logo tampil tetapi bukan elemen interaktif', async () => {
    vi.mocked(window.scrollTo).mockClear();
    render(<Navbar mode="locked" onStart={() => {}} />);
    expect(screen.getByText('BelajarPas')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /BelajarPas/ })).not.toBeInTheDocument();
    await userEvent.click(screen.getByText('BelajarPas'));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('tidak ada elemen yang bisa difokuskan dengan keyboard', async () => {
    render(<Navbar mode="locked" onStart={() => {}} />);
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });
});
