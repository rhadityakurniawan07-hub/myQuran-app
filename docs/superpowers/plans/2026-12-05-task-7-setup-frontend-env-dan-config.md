# Task 7 — Setup Frontend .env.local dan Konfigurasi Dasar

## Deskripsi
Membuat file environment untuk frontend dan memperbaiki konfigurasi Tailwind/Next.js agar siap development.

## Checklist
- [ ] Buat `apps/web/.env.local` dengan `NEXT_PUBLIC_API_URL=http://localhost:3001`
- [ ] Update `apps/web/tailwind.config.ts` content paths tambahkan `"./store/**/*.{ts,tsx}"` dan `"./lib/**/*.{ts,tsx}"`
- [ ] Tambahkan font Amiri (Google Fonts) di `apps/web/app/globals.css` via `@import`
- [ ] Tambahkan class `.arabic-font` untuk RTL Arab di `globals.css`
- [ ] Verifikasi `bun run check-types` dan `bun run lint` bersih di apps/web

## File yang Terkait
- `apps/web/.env.local` (baru)
- `apps/web/tailwind.config.ts`
- `apps/web/app/globals.css`
- `apps/web/app/layout.tsx` (untuk font)

## Kriteria Selesai
- `NEXT_PUBLIC_API_URL` terbaca di kode
- Font Amiri termuat di browser
- Tailwind compile tanpa warning missing content paths