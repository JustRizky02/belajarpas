import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../../App';

const setup = () => userEvent.setup();

/** Jawab n soal dengan urutan opsi (indeks radio) tertentu, lalu berhenti di soal terakhir yang dijawab. */
async function answer(user: ReturnType<typeof setup>, picks: number[]) {
  await user.click(screen.getByRole('button', { name: 'Mulai Kuis' }));
  await user.click(screen.getByRole('button', { name: 'Mulai' }));
  for (let i = 0; i < picks.length; i++) {
    await user.click(screen.getAllByRole('radio')[picks[i]]);
    if (i < 7) await user.click(screen.getByRole('button', { name: 'Lanjut' }));
  }
}

const fill = async (user: ReturnType<typeof setup>, name: string, email: string) => {
  const n = screen.getByLabelText('Nama');
  const e = screen.getByLabelText('Email');
  await user.clear(n);
  await user.clear(e);
  if (name) await user.type(n, name);
  if (email) await user.type(e, email);
  await user.click(screen.getByRole('button', { name: 'Tampilkan Hasil' }));
};

describe('form (AC-24 sampai AC-27)', () => {
  it('Lihat Hasil membuka form dengan catatan privasi; hasil belum tampil', async () => {
    const user = setup();
    render(<App />);
    await answer(user, [0, 0, 0, 0, 0, 0, 0, 0]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    expect(screen.getByText(/tidak disimpan atau dikirim ke mana pun/)).toBeInTheDocument();
    expect(screen.queryByText(/Hasil untuk/)).not.toBeInTheDocument();
  });

  it.each([
    ['', 'a@b.co', 'Nama wajib diisi.'],
    ['   ', 'a@b.co', 'Nama wajib diisi.'],
    ['A', 'a@b.co', 'Nama harus 2 sampai 50 karakter.'],
    ['A'.repeat(51), 'a@b.co', 'Nama harus 2 sampai 50 karakter.'],
    ['123', 'a@b.co', 'Nama harus mengandung huruf.'],
    ['Budi', '', 'Email wajib diisi.'],
    ['Budi', 'budi@', 'Format email belum benar. Contoh: nama@email.com'],
  ])('menolak nama=%j email=%j', async (name, email, message) => {
    const user = setup();
    render(<App />);
    await answer(user, [0, 0, 0, 0, 0, 0, 0, 0]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await fill(user, name, email);
    expect(screen.getByRole('alert')).toHaveTextContent(message);
    expect(screen.queryByText(/Hasil untuk/)).not.toBeInTheDocument();
    // data tidak hilang
    expect(screen.getByLabelText('Email')).toHaveValue(email);
  });

  it('fokus ke field bermasalah pertama dan Kembali mempertahankan jawaban serta isian', async () => {
    const user = setup();
    render(<App />);
    await answer(user, [0, 0, 0, 0, 0, 0, 0, 1]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await user.type(screen.getByLabelText('Email'), 'x@y.zz');
    await fill(user, '', 'x@y.zz');
    expect(screen.getByLabelText('Nama')).toHaveFocus();
    await user.type(screen.getByLabelText('Nama'), 'Ani');
    await user.click(screen.getByRole('button', { name: 'Kembali' }));
    expect(screen.getByText('Soal 8 dari 8')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')[1]).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    expect(screen.getByLabelText('Nama')).toHaveValue('Ani');
  });
});

describe('hasil (AC-28 sampai AC-36)', () => {
  it('semua jawaban opsi pertama (V,K,V,K,V,A,V,K) lengkap dengan elemen wajib', async () => {
    const user = setup();
    render(<App />);
    await answer(user, [0, 0, 0, 0, 0, 0, 0, 0]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await fill(user, '  <b>Sari</b>  ', 'sari@email.com');
    expect(screen.getByText('Hasil untuk <b>Sari</b>')).toBeInTheDocument(); // teks biasa (AC-35)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Visual'); // 4V,3K,1A
    expect(screen.queryByText('sari@email.com')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBe(3 + 4);
    expect(screen.getByText(/Waktu pengerjaan: 00:0\d dari 03:00/)).toBeInTheDocument();
    expect(screen.getByText(/bukan diagnosis/)).toBeInTheDocument();
    expect(screen.queryByText(/hasil ini kurang lengkap/)).not.toBeInTheDocument();
    expect(screen.getAllByRole('progressbar')).toHaveLength(3);
  });

  it('seri dua gaya: gabungan dengan karakteristik dan tips per gaya', async () => {
    const user = setup();
    render(<App />);
    // Visual: q1a,q2c,q3a,q5a ; Auditori: q4c,q6a,q7c,q8b => V4 A4 (opsi: 0,2,0,2,0,0,2,1)
    await answer(user, [0, 2, 0, 2, 0, 0, 2, 1]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await fill(user, 'Dina', 'dina@email.com');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Visual + Auditori');
    expect(screen.getAllByRole('listitem').length).toBe((3 + 4) * 2);
  });

  it('waktu habis: kuis tidak lengkap, N sebagai pembagi, catatan tampil (AC-32)', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Mulai Kuis' }));
    await user.click(screen.getByRole('button', { name: 'Mulai' }));
    await user.click(screen.getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Lanjut' }));
    await user.click(screen.getAllByRole('radio')[1]);
    act(() => void vi.advanceTimersByTime(181_000));
    await fill(user, 'Eka', 'eka@email.com');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Visual + Auditori');
    expect(screen.getByText(/Kamu menjawab 2 dari 8 soal/)).toBeInTheDocument();
    expect(screen.getByText('Waktu habis (03:00)')).toBeInTheDocument();
    expect(screen.getAllByText(/1 dari 2 jawaban · 50%/).length).toBe(2);
    vi.useRealTimers();
  });

  it('Ulangi Kuis menghapus data dan kembali ke landing (AC-36)', async () => {
    const user = setup();
    render(<App />);
    await answer(user, [0, 0, 0, 0, 0, 0, 0, 0]);
    await user.click(screen.getByRole('button', { name: 'Lihat Hasil' }));
    await fill(user, 'Sari', 'sari@email.com');
    await user.click(screen.getByRole('button', { name: 'Ulangi Kuis' }));
    await user.click(screen.getByRole('button', { name: 'Mulai Kuis' }));
    expect(screen.getByRole('timer')).toHaveTextContent('03:00');
    screen.getAllByRole('radio', { hidden: true }).forEach((r) => expect(r).not.toBeChecked());
  });
});
