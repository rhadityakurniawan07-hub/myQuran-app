# Task 9 — Perbaiki API Client (lib/quran-api.ts)

## Deskripsi
Memperbaiki `quran-api.ts` agar tidak mengimpor tipe dari path yang tidak ada (`@/types`) dan membuat fetch API backend berfungsi dengan benar.

## Checklist
- [ ] Hapus `import { type Ayah } from "@/types"` (path tidak ada)
- [ ] Definisikan interface `Surah`, `SurahDetail`, `Ayah` inline di `quran-api.ts`
- [ ] Pastikan `fetchSurahs()` dan `fetchSurahById()` mengembalikan data dari `${NEXT_PUBLIC_API_URL}/api/surahs` dan `/api/surahs/:id`
- [ ] Tambahkan error handling yang return empty array / default object jika API gagal (sebelumnya sudah ada fallback)
- [ ] Verifikasi response shape cocok dengan interface frontend (snake_case: `nama_latin`, `nama_arab`, `jumlah_ayat`, `jenis_wahyu`)

## File yang Terkait
- `apps/web/lib/quran-api.ts`

## Kriteria Selesai
- `bun run check-types` di apps/web lolos
- Fetch ke `http://localhost:3001/api/surahs` mengembalikan 114 item saat di-test manual via curl