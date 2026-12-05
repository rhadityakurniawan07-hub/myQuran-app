# Task 6 — Implementasi Endpoint Nyata

- **Tanggal:** 2026-12-05
- **Fase:** 1 — Data Layer (Backend)

## Tujuan

Mengganti endpoint dummy di backend NestJS dengan endpoint nyata yang mengambil data dari database PostgreSQL melalui Prisma.

## Langkah

- [ ] Ubah `SurahsController` dan `SurahsService`:
  - `GET /api/surahs` → ambil semua surah dari tabel `Surah` (dengan filter kategori Makkiyah/Madaniyah/Surah Pendek/Favorit jika perlu).
  - `GET /api/surahs/:id` → ambil detail surah beserta ayat-ayatnya dari tabel `Ayah`.
  - `GET /api/surahs/:id/audio` → info audio murottal (Qori, URL audio).
- [ ] Ubah `AyahsController` dan `AyahsService`:
  - `GET /api/surahs/:surahId/ayahs` → ambil daftar ayat untuk surah tertentu.
- [ ] Pastikan response dalam format JSON yang siap dikonsumsi oleh frontend Next.js.
- [ ] Uji setiap endpoint dengan browser atau Postman untuk memastikan data muncul dengan benar.

## Output

Backend NestJS menyediakan endpoint nyata:
- `GET /api/surahs`
- `GET /api/surahs/:id`
- `GET /api/surahs/:id/audio`
- `GET /api/surahs/:surahId/ayahs`

Data diambil langsung dari database PostgreSQL, bukan dummy data.
