# Task 21 — Final Verification & Remaining Tasks 7–16

- **Tanggal:** 2026-12-05
- **Fase:** 5 — Final

## Tujuan

Verifikasi seluruh fitur: dashboard, surah detail, audio, font, tema, deploy prep, dan review dev log kedua server.

## Langkah

- [ ] Jalankan `POST /api/seeds/run` dari host → status 201
- [ ] Cek dashboard di `http://localhost:3000` (search, filter, last read)
- [ ] Cek detail surah 1 di `http://localhost:3000/api/surah/1/...` (ayat + audio)
- [ ] Review log `bun run dev` kedua server (API 3001, Web 3000)
- [ ] Catatan penyebab konflik port sebelumnya sudah diselesaikan

## Output

Database 114 surah + 6236 ayat, kedua server berjalan bersamaan, semua fitur tampil.
