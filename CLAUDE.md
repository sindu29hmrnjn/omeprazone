# CLAUDE.md: OmepraZone

Aturan kerja untuk Claude Code di repo ini. Baca sebelum mengubah apa pun.

## Cara berkomunikasi

- Jawab dalam **Bahasa Indonesia**. Pemilik proyek masih belajar Git, Supabase, dan Vercel: jelaskan langkah dengan bahasa sederhana.
- Selalu sebut **di mana** sebuah perintah dijalankan (PowerShell, Supabase SQL Editor, dashboard Vercel, browser). Jangan biarkan perintah PowerShell tertukar dengan SQL.
- Satu perintah PowerShell per blok kode.

## Proyek

- Game web simulasi farmasi rumah sakit, pixel-art 2D. Lihat `README.md` (fitur, struktur folder) dan `docs/rpl/` (SRS, SDD, diagram, STD).
- Next.js **16.5** (App Router) + React 19 + TypeScript strict + Tailwind v4 + Zustand + Supabase. Versi Next.js ini lebih baru dari data latihan: sebelum memakai API Next.js, cek `node_modules/next/dist/docs/`.
- `AGENTS.md` dibuat ulang otomatis oleh `next dev` dan diabaikan Git. Jangan diedit.
- `PROJECT_CONTEXT.md`, `PROJECT_RULES.md`, `docs/DECISIONS.md` **tidak ada** di repo (catatan lokal pemilik repo asli).

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | server lokal di http://localhost:3000 |
| `npm run typecheck` / `npm run lint` / `npm run build` | wajib lulus sebelum push |
| `npm run test:unit` / `npm run test:security` | tes Vitest (unit, keamanan, pemindai rahasia) |
| `npm run test:all` | semua tes, sama dengan CI (lama, butuh `npx playwright install chromium`) |

## Alur deploy

- `origin` = repo milik pemilik proyek ini; `upstream` = repo asli `mechimechirimechi/omeprazone`. **Jangan pernah push ke `upstream`.**
- Push ke `main` di `origin` langsung men-deploy **production** di Vercel (https://omeprazone-chi.vercel.app). Push ke branch lain menghasilkan Preview URL.
- Sebelum `git push` ke `main`: jalankan `npm run typecheck`, `npm run lint`, `npm run build`. Kalau ada yang gagal, perbaiki dulu dan jangan push.
- Sebelum commit, cek `git status`. Kalau `package-lock.json` berubah hanya karena `npm install` (tanda `"peer"` berpindah, dependensi tidak berubah), kembalikan dengan `git checkout -- package-lock.json`. Commit lock file hanya bila dependensi memang diubah.
- Pesan commit mengikuti riwayat: awalan `feat:`, `fix:`, `docs:`, `test:`, `chore:` (boleh dengan cakupan, misal `fix(ui):`), isi dalam Bahasa Indonesia.
- CI (`.github/workflows/ci.yml`) menjalankan `npm run test:all` di setiap push ke `main`. Ada tes yang kadang gagal karena kecepatan mesin GitHub: sarankan **Re-run failed jobs** dulu sebelum mencari bug. Vercel tetap men-deploy walaupun CI gagal.

## Rahasia

- Hanya dua variabel: `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY`, di `.env.local` (diabaikan Git) dan di Vercel → Settings → Environment Variables. Keduanya hanya dibaca di server.
- **Jangan** membaca, menampilkan, menyalin, atau meminta nilai kunci di chat. **Jangan** memberi awalan `NEXT_PUBLIC_`. **Jangan** menulis nilai asli di `.env.example`, kode, tes, atau dokumen.
- `scripts/scan-secrets.mjs` menggagalkan CI kalau ada pola mirip kunci Supabase, JWT, atau token GitHub di file terlacak atau di riwayat Git. Jangan menulis contoh kunci yang terlihat asli.
- `E2E_ALLOW` hanya untuk tes lokal. Jangan diset di Vercel.

## Database (Supabase)

- Migrasi ada di `supabase/migrations/` (`0001`–`0005`, **semuanya sudah dijalankan** di proyek Supabase production).
- Kode dan push **tidak** menjalankan migrasi. Pemilik proyek menjalankannya sendiri di Supabase → SQL Editor. Kalau perubahan butuh tabel/kolom baru:
  1. buat file berikutnya (`0006_nama.sql`), idempoten (`if not exists`, `create or replace`, `drop policy if exists`), RLS aktif, penulisan hanya lewat `service_role`;
  2. beri tahu pemilik proyek untuk menjalankannya **sebelum** kode yang membutuhkannya di-push ke `main`;
  3. perbarui `supabase/tests/rls_check.sql` dan tes keamanan bila menyentuh RLS.
- `0001_scores.sql` **tidak** idempoten: jangan sarankan menjalankannya ulang.

## Dokumentasi lokal

- `docs/*` diabaikan Git kecuali `docs/rpl/` yang sudah terlacak. Panduan langkah demi langkah untuk pemilik proyek ada di `docs/PANDUAN_SETUP_LENGKAP.md` (hanya lokal). Perbarui panduan itu bila alur kerja berubah.
