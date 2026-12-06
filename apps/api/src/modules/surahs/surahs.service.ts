import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"

export interface Surah {
  nomor: number
  nama_latin: string
  nama_arab: string
  arti: string
  jumlah_ayat: number
  jenis_wahyu: string
  audio_full: Record<string, unknown>
}

export interface SurahDetail extends Surah {
  ayat: Ayah[]
}

export interface Ayah {
  nomor: string
  arab: string
  latin: string
  terjemahan: string
  audio: Record<string, unknown>
}

@Injectable()
export class SurahsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Surah[]> {
    const surahs = await this.prisma.surah.findMany({
      orderBy: { nomor: "asc" },
      select: {
        nomor: true,
        namaLatin: true,
        namaArab: true,
        arti: true,
        jumlahAyat: true,
        jenisWahyu: true,
        audioFull: true,
      },
    })

    return surahs.map((s) => ({
      nomor: s.nomor,
      nama_latin: s.namaLatin,
      nama_arab: s.namaArab,
      arti: s.arti ?? "",
      jumlah_ayat: s.jumlahAyat,
      jenis_wahyu: s.jenisWahyu,
      audio_full: s.audioFull ? JSON.parse(s.audioFull) : {},
    }))
  }

  async findOne(id: number): Promise<SurahDetail> {
    const surah = await this.prisma.surah.findUnique({
      where: { nomor: id },
      include: {
        ayats: {
          orderBy: { nomorAyat: "asc" },
          select: {
            nomorAyat: true,
            arab: true,
            latin: true,
            terjemahan: true,
            audio: true,
          },
        },
      },
    })

    if (!surah) throw new Error(`Surah ${id} not found`)

    return {
      nomor: surah.nomor,
      nama_latin: surah.namaLatin,
      nama_arab: surah.namaArab,
      arti: surah.arti ?? "",
      jumlah_ayat: surah.jumlahAyat,
      jenis_wahyu: surah.jenisWahyu,
      audio_full: surah.audioFull ? JSON.parse(surah.audioFull) : {},
      ayat: surah.ayats.map((a) => ({
        nomor: `${surah.nomor}:${a.nomorAyat}`,
        arab: a.arab,
        latin: a.latin ?? "",
        terjemahan: a.terjemahan,
        audio: a.audio ? JSON.parse(a.audio) : {},
      })),
    }
  }

  async getAudioInfo(id: number) {
    const surah = await this.prisma.surah.findUnique({
      where: { nomor: id },
      select: { nomor: true, namaLatin: true, audioFull: true },
    })

    if (!surah) throw new Error(`Surah ${id} not found`)

    return {
      surah: surah.nomor,
      nama: surah.namaLatin,
      qari: "Misyari Rasyid",
      audio_full: surah.audioFull ? JSON.parse(surah.audioFull) : {},
    }
  }
}
