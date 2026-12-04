import { Controller, Get, Param, Query } from "@nestjs/common"
import { AyahsService } from "./ayahs.service"

@Controller("api/surahs/:surahId/ayahs")
export class AyahsController {
  constructor(private readonly ayahsService: AyahsService) {}

  @Get()
  async findBySurah(@Param("surahId") surahId: string) {
    return this.ayahsService.findBySurah(+surahId)
  }
}