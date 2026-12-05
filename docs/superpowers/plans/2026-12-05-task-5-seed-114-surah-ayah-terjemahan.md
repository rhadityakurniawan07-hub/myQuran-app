# Task 5 — Seed 114 Surah + Ayat + Terjemahan

- **Tanggal:** 2026-12-05
- **Fase:** 1 — Data Layer (Backend)

## Tujuan

Mengisi database dengan data lengkap: 114 surah beserta ayat-ayatnya dan terjemahan bahasa Indonesia, sehingga aplikasi memiliki data Al-Qur'an yang utuh.

## Langkah

- [ ] Buat skrip seeder di `apps/api/src/seeds/` (atau lokasi yang sesuai di NestJS).
- [ ] Siapkan data 114 surah (nomor, nama Latin, nama Arab, jumlah ayat, jenis wahyu).
- [ ] Siapkan data ayat untuk setiap surah (arab, latin/transliterasi, terjemahan bahasa Indonesia).
- [ ] Jalankan sezer untuk memasukkan semua data ke database PostgreSQL lokal.
- [ ] Verifikasi jumlah data: 114 baris di tabel Surah, dan total ayat sesuai dengan Al-Qur'an (6236 ayat).

## Output

Database PostgreSQL lokal terisi data lengkap 114 surah + ayat + terjemahan.

**Catatan:** Data sumber bisa diambil dari API eksternal (Al-Quran.id / Al-Quran Cloud / Kemenag) lalu disimpan ke database lokal agar tidak harus fetch berulang kali saat membuka aplikasi.
