# Task 4 — Prisma Schema Final + Migrasi ke Neon

- **Tanggal:** 2026-12-05
- **Fase:** 1 — Data Layer (Backend)

## Tujuan

Mengakhiri struktur skema database dan menyiapkan migrasi ke PostgreSQL Neon untuk produksi.

## Langkah

- [ ] Periksa kembali `apps/api/prisma/schema.prisma` agar semua model final (User, Surah, Ayah, LastRead, Favorite, Note) sesuai kebutuhan PRD.
- [ ] Pastikan provider adalah `postgresql` (kompatibel dengan Neon).
- [ ] Simpan `schema.prisma` sebagai versi final untuk development dan produksi.
- [ ] Dokumentasikan perintah migrasi untuk Neon:
  ```bash
  DATABASE_URL="postgresql://...neon..." bunx prisma migrate deploy
  ```

## Output

`schema.prisma` final dan siap untuk di-migrasi ke Neon saat deploy.

**Catatan:** Untuk development saat ini tetap pakai PostgreSQL lokal (`myquran_db`). Neon hanya digunakan saat deploy nanti.
