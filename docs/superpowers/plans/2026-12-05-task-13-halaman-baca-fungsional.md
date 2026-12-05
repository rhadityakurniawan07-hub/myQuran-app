# Task 13 — Membuat Halaman Baca Surah Fungsional (app/surah/[id]/page.tsx)

## Deskripsi
Mengubah halaman baca surah dari dummy data menjadi fetch dari API, dengan render ayat lengkap, kontrol font, toggle konten, dan audio.

## Checklist
- [ ] Fetch `GET /api/surahs/:id` untuk detail surah + ayat
- [ ] Render tiap ayat:
  - Teks Arab (RTL, font Amiri, ukuran besar, rata kanan)
  - Teks Latin/Transliterasi (miring, warna pudar, rata kiri)
  - Teks Terjemahan Indonesia (rata kiri)
- [ ] Kontrol ukuran teks: A- (kecil), A (normal), A+ (besar) — ubah CSS variable atau inline style
- [ ] Toggle konten: Latin aktif/nonaktif, Terjemahan aktif/nonaktif, Mode Fokus (sembunyikan non-esensial)
- [ ] Tombol "Putar Murottal Surah": mainkan `audio_full` qari Misyari Rasyid (dari field `audio_full` API)
- [ ] Tombol play per ayat: mainkan `audio` ayat tersebut
- [ ] Simpan `lastSurah` dan `lastAyah` ke Zustand store saat halaman dimuat/ayat di-play
- [ ] Header surah: badge jenis wahyu + jumlah ayat, nama Arab besar, nama Latin + nomor, arti
- [ ] Tombol kembali ke daftar surah

## File yang Terkait
- `apps/web/app/surah/[id]/page.tsx`
- `apps/web/lib/quran-api.ts`
- `apps/web/store/use-audio-store.ts`

## Kriteria Selesai
- Halaman baca menampilkan ayat lengkap dari API
- Font Arab Amiri termuat dengan benar RTL
- Kontrol ukuran teks berfungsi
- Audio surah penuh dan per-ayat diputar dari CDN equran.id
- "Terakhir dibaca" tersimpan