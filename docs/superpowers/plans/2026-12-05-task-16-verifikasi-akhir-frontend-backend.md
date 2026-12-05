# Task 16 — Verifikasi Akhir Frontend + Backend

## Deskripsi
Menjalankan semua perintah verifikasi dan memastikan aplikasi berjalan end-to-end (baca surah, audio, tema, responsif).

## Checklist
- [ ] Jalankan `bun run dev` di root — web berjalan di :3000, api di :3001
- [ ] Akses `http://localhost:3000` — dashboard tampil 114 surah dari API
- [ ] Klik surah → halaman baca tampil ayat Arab/Latin/Terjemahan
- [ ] Klik "Putar Murottal Surah" → audio berputar, mini player muncul
- [ ] Toggle Light/Dark mode berfungsi dan tersimpan setelah refresh
- [ ] Kontrol A-/A/A+, toggle Latin/Terjemahan, Mode Fokus berfungsi
- [ ] "Terakhir dibaca" tersimpan dan tampil di dashboard
- [ ] Jalankan `bun run build` di root — semua workspace build sukses
- [ ] Jalankan `bun run check-types` — bersih
- [ ] Jalankan `bun run lint` — bersih
- [ ] Cek `/api/surahs`, `/api/surahs/1`, `/api/surahs/1/ayahs`, `/api/surahs/1/audio` mengembalikan data valid

## File yang Terkait
- Semua file frontend yang dibuat di Task 7–15
- `apps/api` (endpoint & seed data)

## Kriteria Selesai
- Tidak ada error console di browser
- Build sukses tanpa error TypeScript
- Semua fitur MVP PRD berjalan