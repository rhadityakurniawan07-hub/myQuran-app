# Task 3 — Setup Database PostgreSQL Lokal

- **Tanggal:** 2026-12-05
- **Fase:** 0 — Fondasi

## Tujuan

Menghubungkan aplikasi ke database PostgreSQL lokal untuk development. Database Neon (cloud) akan digunakan nanti saat deploy.

## Langkah

- [ ] Pastikan PostgreSQL lokal sudah terinstall dan berjalan (di komputer sudah tersedia: `postgresql-x64-18`)
- [ ] Buat database baru: `CREATE DATABASE myquran_db;`
- [ ] Buat file `apps/api/.env` dengan isi:
  ```
  DATABASE_URL="postgresql://postgres@localhost:5432/myquran_db"
  ```
- [ ] Jalankan migrasi Prisma:
  ```bash
  bunx prisma migrate dev --name init
  ```
- [ ] Verifikasi tabel sudah terbentuk (Surah, Ayah, LastRead, Favorite, Note, User)

## Output

Database PostgreSQL lokal terhubung dan semua tabel sudah tersedia.

**Catatan:** Untuk deploy ke produksi nanti, cukup ganti `DATABASE_URL` di `.env` menjadi connection string dari Neon, provider tetap `postgresql` jadi tidak perlu mengubah `schema.prisma`.
