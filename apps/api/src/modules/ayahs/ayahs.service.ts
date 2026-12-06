import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"

export interface Ayah {
  nomor: string
  arab: string
  latin: string
  terjemahan: string
  audio: Record<string, unknown>
}

@Injectable()
export class AyahsService {
  constructor(private readonly prisma: PrismaService) {}

  async findBySurah(surahId: number): Promise<Ayah[]> {
    const surah = await this.prisma.surah.findUnique({
      where: { nomor: surahId },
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

    if (!surah) throw new Error(`Surah ${surahId} not found`)

    return surah.ayats.map((a) => ({
      nomor: `${surahId}:${a.nomorAyat}`,
      arab: a.arab,
      latin: a.latin ?? "",
      terjemahan: a.terjemahan,
      audio: a.audio ? JSON.parse(a.audio) : {},
    }))
  }
}
