# Task 19 — Deploy Preparation

- **Tanggal:** 2026-12-05
- **Fase:** 3 — Deploy

## Tujuan

Siapkan variabel untuk deployment ke hosting (Vercel/Railway/Render/dll) dan ganti DATABASE_URL ke connection string cloud.

## Langkah

- [ ] Buat file `.env` di komputer dengan isi:
  ```
  DATABASE_URL="postgresql://<cloud db>"
  QURAN_API_BASE_URL=https://equran.id/api/v2
  QURAN_API_KEY=<kunci asli>
  QURAN_API_QARI=Misyari Rasyid
  ```
- [ ] Pastikan file `.env` **tidak di-commit** (ada di `.gitignore`: baris 9–13)
- [ ] Salin variabel ke hosting secara manual (Environment Variables):
  ```
  QURAN_API_KEY=<kunci>
  DATABASE_URL=<connection string cloud>
  PORT=3001   # backend
  PORT=3000   # frontend
  NEXT_PUBLIC_API_URL=http://host:3001
  ```
- [ ] Verifikasi server di produksi mendengarkan port 3001

## Output

Hosting bisa diakses via `http://host:3000` (web) dan `http://host:3001` (api).
