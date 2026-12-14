import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => window.history.replaceState(null, '', '/'));

const startButtons = () => [
  // urutan: navbar, hero, CTA penutup
  screen.getByRole('button', { name: 'Mulai Kuis' }),
  ...screen.getAllByRole('button', { name: 'Mulai Kuis Sekarang' }),
];

describe('integrasi landing page dan kuis', () => {
  it('membuka landing page lengkap dengan navbar dan footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Belajar Nggak Efektif?');
    expect(screen.getByRole('button', { name: 'Mulai Kuis' })).toBeEnabled();
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Produk fiktif untuk tugas seleksi');
  });

  it.each([0, 1, 2])('tombol Mulai Kuis ke-%i membuka layar kuis', async (index) => {
    render(<App />);
    const buttons = startButtons();
    expect(buttons).toHaveLength(3);
    await userEvent.click(buttons[index]);
    expect(screen.getByRole('heading', { name: 'Sebelum mulai' })).toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('layar kuis: navbar tampil tetapi terkunci (FR-05)', async () => {
    render(<App />);
    await userEvent.click(startButtons()[0]);
    expect(screen.getByRole('button', { name: 'Mulai Kuis' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: /kembali ke atas/ })).not.toBeInTheDocument();
    expect(screen.getByText('BelajarPas')).toBeInTheDocument();
  });

  it('fokus berpindah ke judul layar dan tampilan digulir ke atas', async () => {
    render(<App />);
    await userEvent.click(startButtons()[1]);
    expect(screen.getByRole('heading', { name: 'Sebelum mulai' })).toHaveFocus();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });

  it('klik ganda tombol tidak merusak state', async () => {
    render(<App />);
    await userEvent.dblClick(startButtons()[1]);
    expect(screen.getByRole('heading', { name: 'Sebelum mulai' })).toBeInTheDocument();
  });

  it('Ulangi Kuis dari hasil mengembalikan landing dan navbar aktif', async () => {
    render(<App />);
    await userEvent.click(startButtons()[2]);
    await userEvent.click(screen.getByRole('button', { name: 'Mulai' }));
    for (let i = 0; i < 7; i++) {
      await userEvent.click(screen.getAllByRole('radio')[0]);
      await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    }
    await userEvent.click(screen.getAllByRole('radio')[0]);
    await userEvent.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await userEvent.type(screen.getByLabelText('Nama'), 'Sari');
    await userEvent.type(screen.getByLabelText('Email'), 'sari@email.com');
    await userEvent.click(screen.getByRole('button', { name: 'Tampilkan Hasil' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Visual');
    await userEvent.click(screen.getByRole('button', { name: 'Ulangi Kuis' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Belajar Nggak Efektif?');
    expect(screen.getByRole('button', { name: 'Mulai Kuis' })).toBeEnabled();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('URL selain "/" dirapikan ke "/" dan landing yang tampil (AC akses langsung)', () => {
    window.history.pushState(null, '', '/result');
    render(<App />);
    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Belajar Nggak Efektif?');
  });
});
