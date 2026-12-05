# Task 8 — Perbaiki Routing dan Layout (app/page.tsx, layout.tsx)

## Deskripsi
Memperbaiki routing halaman utama yang masih error (`<Route>` yang salah) dan memasang `GlobalHeader` ke semua halaman.

## Checklist
- [ ] Perbaiki `apps/web/app/page.tsx`: render `Dashboard` langsung (hapus `<Route>` dan `Suspense` yang salah)
- [ ] Impor dan pasang `GlobalHeader` di `apps/web/app/layout.tsx` atau setiap page yang membutuhkan
- [ ] Verifikasi halaman root menampilkan dashboard tanpa error konsol
- [ ] Link navigasi di GlobalHeader (`Pilih Surah`) mengarah ke `/dashboard` atau halaman daftar surah

## File yang Terkait
- `apps/web/app/page.tsx`
- `apps/web/app/layout.tsx`
- `apps/web/components/layout/global-header.tsx`
- `apps/web/app/dashboard/page.tsx`

## Kriteria Selesai
- `GET /` menampilkan dashboard tanpa crash
- Header terlihat di semua halaman
- Tidak ada error TypeScript/import di build