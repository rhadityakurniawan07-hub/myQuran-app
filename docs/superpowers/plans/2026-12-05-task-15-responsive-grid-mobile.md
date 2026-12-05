# Task 15 — Grid Responsif & Mobile Adjustments

## Deskripsi
Menyesuaikan grid surah (3 kolom desktop → 1–2 kolom mobile) dan memastikan floating player menempel di atas navigasi bawah saat mobile.

## Checklist
- [ ] Ganti `grid-cols-1 md:grid-cols-5 gap-4` di dashboard ke grid yang sesuai (misal: `md:grid-cols-2 lg:grid-cols-3`).
- [ ] Untuk mobile (screen width < 640px), grid menjadi 1 atau 2 kolom (stacking).
- [ ] Floating audio player hanya muncul di bagian bawah tengah pada desktop; di mobile menempel di atas bottom nav.
- [ ] Verifikasi responsif di Chrome DevTools / emulator mobile.

## File yang Terkait
- `apps/web/app/dashboard/page.tsx`
- `apps/web/app/surah/[id]/page.tsx`

## Kriteria Selesai
- Dashboard terlihat 1–2 kolom di mobile, 3 kolom di desktop.
- Player audio muncul di bawah layar dan persist antar halaman.