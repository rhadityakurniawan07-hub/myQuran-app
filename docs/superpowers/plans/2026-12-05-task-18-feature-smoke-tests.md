# Task 18 — Feature Smoke Tests

- **Tanggal:** 2026-12-05
- **Fase:** 2 — Frontend

## Tujuan

Pastikan dashboard, search, filter kategori, quick links, last-read card, dan detail surah (ayat + audio) berjalan di `http://localhost:3000`.

## Langkah

- [ ] Jalankan `apps/web/app/page.tsx` (Dashboard) → http://localhost:3000
- [ ] Jalankan `apps/web/app/surah/1/page.tsx` (detail surah 1) → http://localhost:3000/api/surah/1/... atau `/surah/1`
- [ ] Uji tab font (A-/A/A+) dan toggle Latin / Terjemahan / Mode Fokus
- [ ] Uji Floating Audio Player di bagian bawah (bottom-center)
- [ ] Uji Global Header theme (moon/sun) via `localStorage`

## Output

Kedua halaman tampil, ayat terload Arab/Latin/Terjemahan, audio play, dan tema dark/light beralih.
