# Task 11 — Implementasi GlobalHeader dan Tema Toggle (Dark/Light)

## Deskripsi
Memasang `GlobalHeader` ke seluruh halaman dan membuat tombol Mode Terang/Terang berfungsi sebagai toggle tema.

## Checklist
- [ ] Pasang `GlobalHeader` di `apps/web/app/layout.tsx` atau semua page
- [ ] Tambah logika toggle class `dark` di `<html>` berdasarkan localStorage
- [ ] Simpan preferensi tema ke localStorage saat toggle
- [ ] Ikon matahari/bulan di GlobalHeader berubah sesuai tema aktif
- [ ] Warna UI mengikuti Tailwind `dark:` variant (background gelap default, teks terang)

## File yang Terkait
- `apps/web/app/layout.tsx`
- `apps/web/components/layout/global-header.tsx`
- `apps/web/app/globals.css`

## Kriteria Selesai
- Klik tombol "Mode Terang" ganti background dari gelap ke terang dan sebaliknya
- Preferensi disimpan dan masih ada setelah refresh halaman
- Default tema adalah Dark Mode