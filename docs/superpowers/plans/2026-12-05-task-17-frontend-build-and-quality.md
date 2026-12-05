# Task 17 — Frontend Build & Quality

- **Tanggal:** 2026-12-05
- **Fase:** 1 — Frontend

## Tujuan

Build frontend (`apps/web`), jalankan linter, pastikan output dan konfigurasi Tailwind benar.

## Langkah

- [ ] Jalankan `bun run build` di `apps/web`
- [ ] Jalankan `bun run lint` (script next lint)
- [ ] Verifikasi output `dist/` dan `public/` ada
- [ ] Pastikan `tailwind.config.ts` paths mencakup `./store/`, `./lib/`
- [ ] Pastikan `globals.css` import font Amiri dan class `.arabic-font` tetap valid

## Output

Frontend build lolos, lint clean, semua file output tersedia di `dist/` dan `public/`.
