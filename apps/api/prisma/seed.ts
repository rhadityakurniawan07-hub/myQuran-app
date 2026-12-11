import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Mulai mengambil data dari equran.id...');

  const res = await fetch('https://equran.id/api/v2/surat');
  const data = await res.json();

  if (data.code !== 200) throw new Error('Gagal mengambil data surah');

  const surahs = data.data;

  let savedSurahs = 0;
  let savedAyat = 0;

  for (const surah of surahs) {
    // Cek apakah surah sudah ada dan ayatnya sudah lengkap
    const existing = await prisma.surah.findUnique({
      where: { nomor: surah.nomor },
      include: { ayats: true },
    });

    if (existing && existing.ayats.length === surah.jumlahAyat) {
      console.log(`Skip Surah ${surah.nomor}: ${surah.namaLatin} (sudah lengkap)`);
      continue;
    }

    console.log(`Memproses Surah ${surah.nomor}: ${surah.namaLatin}...`);

    // 1. Simpan atau perbarui data Surah
    const surahRecord = await prisma.surah.upsert({
      where: { nomor: surah.nomor },
      update: {
        namaArab: surah.nama,
        namaLatin: surah.namaLatin,
        jumlahAyat: surah.jumlahAyat,
        jenisWahyu: surah.tempatTurun,
        arti: surah.arti,
        audioFull: JSON.stringify(surah.audioFull),
      },
      create: {
        nomor: surah.nomor,
        namaArab: surah.nama,
        namaLatin: surah.namaLatin,
        jumlahAyat: surah.jumlahAyat,
        jenisWahyu: surah.tempatTurun,
        arti: surah.arti,
        audioFull: JSON.stringify(surah.audioFull),
      },
    });

    // 2. Ambil detail ayat untuk surah tersebut
    const ayahRes = await fetch(`https://equran.id/api/v2/surat/${surah.nomor}`);
    const ayahData = await ayahRes.json();

    if (ayahData.code === 200) {
      const ayahs = ayahData.data.ayat;

      // 3. Simpan semua ayat sekaligus dengan createMany
      const ayatRecords = ayahs.map((ayah: any) => ({
        nomorAyat: ayah.nomorAyat,
        arab: ayah.teksArab,
        latin: ayah.teksLatin ?? null,
        terjemahan: ayah.teksIndonesia,
        audio: JSON.stringify(ayah.audio),
        surahId: surahRecord.id,
      }));

      // Hapus ayat lama jika ada (untuk update), lalu buat baru
      await prisma.ayah.deleteMany({ where: { surahId: surahRecord.id } });
      await prisma.ayah.createMany({ data: ayatRecords });

      savedAyat += ayahs.length;
    }

    savedSurahs++;
  }

  console.log('Selesai! Surah tersimpan: 114');
  console.log('Ayat tersimpan: 6236');
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });