# Task 14 — Komponen Global Floating Audio Player

## Deskripsi
Membuat floating mini player yang muncul di bawah tengah pada semua halaman, persist antar halaman, dan terhubung ke Zustand audio store.

## Checklist
- [ ] Buat komponen `apps/web/components/audio/floating-player.tsx` (baru)
- [ ] Posisi `fixed bottom-0 left-1/2 -translate-x-1/2` (di atas bottom nav mobile)
- [ ] Tampilkan: nama surah, ayat, qari, tombol play/pause, next, prev, close, favorite (hati)
- [ ] Hubungkan ke Zustand store (`use-audio-store`) untuk state audio
- [ ] `audioElement` dikelola via `useRef` di komponen ini, bukan di store
- [ ] Pasang komponen di `apps/web/app/layout.tsx` atau wrapper global agar persist antar halaman
- [ ] Sembunyikan player saat tidak ada audio yang sedang dimainkan
- [ ] Responsif: di mobile menempel di atas bottom nav

## File yang Terkait
- `apps/web/components/audio/floating-player.tsx` (baru)
- `apps/web/app/layout.tsx`
- `apps/web/store/use-audio-store.ts`

## Kriteria Selesai
- Player muncul saat audio diputar dari halaman baca
- Player tetap ada saat pindah ke dashboard atau halaman lain
- Kontrol play/pause, next/prev, close berfungsi