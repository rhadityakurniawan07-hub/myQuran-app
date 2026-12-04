import { Injectable } from "@nestjs/common"

export interface Ayah {
  nomor: string
  arab: string
  latin: string
  terjemahan: string
}

@Injectable()
export class AyahsService {
  async findBySurah(surahId: number): Promise<Ayah[]> {
    // TODO: connect to Prisma database / external API
    const total = surahId === 1 ? 7 : 10
    return Array.from({ length: total }, (_, i) => ({
      nomor: `${surahId}:${i + 1}`,
      arab: "بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ",
      latin: "Bismillah ir-Rahman ir-Rahim",
      terjemahan: "Dengan nama Allah, Yang Maha Pengasih, Maha Penyayang",
    }))
  }
}