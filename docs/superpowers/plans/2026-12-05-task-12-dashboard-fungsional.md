# Task 12 — Membuat Dashboard Fungsional (app/dashboard/page.tsx)

## Deskripsi
Mengubah dashboard dari static placeholder menjadi halaman yang fetch data dari backend dan menampilkan grid 114 surah dengan search, filter kategori, dan quick links.

## Checklist
- [ ] Fetch `GET /api/surahs` saat mount menggunakan `quran-api.ts`
- [ ] Tampilkan grid 114 surah (3 kolom desktop, responsif 1-2 kolom mobile)
- [ ] Setiap kartu surah: nomor, nama Latin, nama Arab, arti, jenis wahyu, jumlah ayat, ikon hati (favorite)
- [ ] Search bar: filter surah berdasarkan nama Latin / Arab / arti / nomor
- [ ] Dropdown urutan: Nomor (1-114)
- [ ] Dropdown kategori: Semua, Makkiyah, Madaniyah, Surah Pendek (<=120 ayat), Favorit
- [ ] Quick links: Al-Kahfi, Yasin, Ar-Rahman, Al-Waqi'ah, Al-Mulk (navigate ke `/surah/[id]`)
- [ ] Card "Terakhir Dibaca": baca `lastSurah`/`lastAyah` dari Zustand store, navigate ke halaman baca
- [ ] Terapkan tema dark/light sesuai toggle

## File yang Terkait
- `apps/web/app/dashboard/page.tsx`
- `apps/web/lib/quran-api.ts`
- `apps/web/store/use-audio-store.ts` (untuk last read)

## Kriteria Selesai
- Halaman dashboard menampilkan 114 kartu surah dengan data asli dari API
- Search dan filter berfungsi
- Quick links mengarahkan ke halaman baca yang benar
- Grid responsif pada mobile