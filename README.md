# BelajarPas — Kuis Gaya Belajar

Kuis 8 soal untuk mengenali kecenderungan gaya belajar (Visual, Auditori, Kinestetik).
React + TypeScript + Vite + Tailwind CSS. Tanpa backend, database, atau login.

## Status
Seluruh fitur PRD v1.3 sudah diimplementasikan: landing page, kuis 8 soal dengan timer hitung mundur
(kartu pengantar, peringatan, waktu habis otomatis), form nama dan email, halaman hasil (tunggal, gabungan,
seimbang, kuis tidak lengkap), dan "Ulangi Kuis". Semua data hanya ada di memori.

## Perintah
- `npm install` — pasang dependensi
- `npm run dev` — server pengembangan
- `npm run test` — jalankan pengujian
- `npm run build` — periksa tipe dan build ke `dist/`

## Deploy (Vercel)
Impor repositori ke Vercel; preset Vite terdeteksi otomatis (`npm run build`, output `dist/`). `vercel.json` sudah ada.

## Batasan
Tanpa router (URL tetap `/`), refresh kembali ke landing, tidak ada penyimpanan data. Durasi timer ada di `src/config.ts`.

Dokumen perencanaan ada di `docs/` (`PRD.md` sudah disalin; `ARCHITECTURE.md` dan `PROMPT_LOG.md` menyusul).
