import { Injectable } from "@nestjs/common"

export interface Surah {
  nomor: number
  nama_latin: string
  nama_arab: string
  jumlah_ayat: number
  jenis_wahyu: string
}

@Injectable()
export class SurahsService {
  async findAll(): Promise<Surah[]> {
    // TODO: connect to Prisma database
    return [
      { nomor: 1, nama_latin: "Al-Fatihah", nama_arab: "الفاتحة", jumlah_ayat: 7, jenis_wahyu: "Makkiyah" },
      { nomor: 2, nama_latin: "Al-Baqarah", nama_arab: "البقرة", jumlah_ayat: 286, jenis_wahyu: "Makkiyah" },
    ]
  }

  async findOne(id: number): Promise<Surah> {
    const surah = (await this.findAll()).find((s) => s.nomor === id)
    if (!surah) throw new Error(`Surah ${id} not found`)
    return surah
  }

  async getAudioInfo(id: number) {
    // TODO: fetch audio info from external API
    return { surah: id, qari: "Misyari Rasyid", url: `https://example.com/audio/${id}` }
  }
}