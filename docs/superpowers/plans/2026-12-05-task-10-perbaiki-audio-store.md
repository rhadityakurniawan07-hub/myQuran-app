# Task 10 — Perbaiki Zustand Audio Store (SSR-safe)

## Deskripsi
Menghilangkan error `localStorage` di client-side saat module di-import (server rendering), serta memperbaiki logika `play`, `pause`, `next`, `prev`.

## Checklist
- [ ] Guard akses `localStorage` dengan cek `typeof window === "undefined"` atau di dalam `useEffect`
- [ ] Jangan simpan `audioElement` di state Zustand (gunakan `useRef` di komponen player)
- [ ] `play(surahNumber, ayatNumber)`: mainkan URL audio dari API (mis. dari `audio_full` qari Misyari Rasyid atau URL per-ayat)
- [ ] `pause()`: pause audio dan set `isPlaying: false`
- [ ] `next()`/`prev()`: naik/turun `currentAyah` dengan benar (perlu baca nilai terkini dari state)
- [ ] `lastSurah`/`lastAyah` dibaca dari localStorage aman di client

## File yang Terkait
- `apps/web/store/use-audio-store.ts`

## Kriteria Selesai
- Tidak ada error `window is not defined` saat render server component
- `bun run check-types` di apps/web lolos