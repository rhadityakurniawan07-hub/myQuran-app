import { Injectable, Logger } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { PrismaService } from "../../prisma/prisma.service"

interface SeedSurah {
  nomor: number
  namaLatin: string
  nama: string
  arti: string
  jumlahAyat: number
  tempatTurun: string
  audioFull: unknown
}

interface SeedAyah {
  nomorAyat: number
  teksArab: string
  teksLatin: string
  teksIndonesia: string
  audio: unknown
}

@Injectable()
export class SeedsService {
  private readonly logger = new Logger(SeedsService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async run() {
    this.logger.log("Memulai seeding data Al-Qur'an...")

    // 1. Seed surah
    await this.seedSurahs()

    // 2. Seed ayat per surah
    await this.seedAyahs()

    this.logger.log("Seeding selesai.")
    return { status: "ok" }
  }

  private get baseUrl(): string {
    return this.config.get("QURAN_API_BASE_URL") ?? "https://equran.id/api/v2"
  }

  // equran.id is public; no Bearer token required.
  private get headers(): Record<string, string> {
    return { "Content-Type": "application/json" }
  }

  async seedSurahs() {
    try {
      const res = await fetch(`${this.baseUrl}/surat`, { headers: this.headers })
      if (!res.ok) {
        throw new Error(`Gagal fetch daftar surah: ${res.status}`)
      }
      const json = (await res.json()) as { data: SeedSurah[] }
      const surahs = json.data

      let count = 0
      for (const s of surahs) {
        await this.prisma.surah.upsert({
          where: { nomor: s.nomor },
          update: {
            namaLatin: s.namaLatin,
            namaArab: s.nama,
            arti: s.arti,
            jumlahAyat: s.jumlahAyat,
            jenisWahyu: s.tempatTurun.toLowerCase() === "mekah" ? "Makkiyah" : "Madaniyah",
            audioFull: JSON.stringify(s.audioFull),
          },
          create: {
            nomor: s.nomor,
            namaLatin: s.namaLatin,
            namaArab: s.nama,
            arti: s.arti,
            jumlahAyat: s.jumlahAyat,
            jenisWahyu: s.tempatTurun.toLowerCase() === "mekah" ? "Makkiyah" : "Madaniyah",
            audioFull: JSON.stringify(s.audioFull),
          },
        })
        count++
      }

      this.logger.log(`Surah tersimpan: ${count}`)
      return { count }
    } catch (error) {
      this.logger.error(`Gagal seeding surah: ${error instanceof Error ? error.message : String(error)}`)
      throw error
    }
  }

  async seedAyahs() {
    const surahs = await this.prisma.surah.findMany()
    let totalAyat = 0

    for (const surah of surahs) {
      const res = await fetch(`${this.baseUrl}/surat/${surah.nomor}`, {
        headers: this.headers,
      })
      const json = (await res.json()) as { data: { ayat: SeedAyah[] } }
      const ayat = json.data.ayat

      for (const a of ayat) {
        await this.prisma.ayah.upsert({
          where: {
            surahId_nomorAyat: {
              surahId: surah.id,
              nomorAyat: a.nomorAyat,
            },
          },
          update: {
            arab: a.teksArab,
            latin: a.teksLatin,
            terjemahan: a.teksIndonesia,
            audio: JSON.stringify(a.audio),
          },
          create: {
            nomorAyat: a.nomorAyat,
            arab: a.teksArab,
            latin: a.teksLatin,
            terjemahan: a.teksIndonesia,
            audio: JSON.stringify(a.audio),
            surah: { connect: { id: surah.id } },
          },
        })
        totalAyat++
      }
    }

    this.logger.log(`Ayat tersimpan: ${totalAyat}`)
    return { count: totalAyat }
  }
}
