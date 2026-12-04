import { Controller, Get, Param } from "@nestjs/common"
import { SurahsService } from "./surahs.service"

@Controller("api/surahs")
export class SurahsController {
  constructor(private readonly surahsService: SurahsService) {}

  @Get()
  async findAll() {
    return this.surahsService.findAll()
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.surahsService.findOne(+id)
  }

  @Get(":id/audio")
  async getAudioInfo(@Param("id") id: string) {
    return this.surahsService.getAudioInfo(+id)
  }
}