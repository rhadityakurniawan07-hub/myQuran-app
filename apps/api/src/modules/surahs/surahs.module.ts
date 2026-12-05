import { Module } from "@nestjs/common"
import { SurahsController } from "./surahs.controller"
import { SurahsService } from "./surahs.service"
import { PrismaModule } from "../../prisma/prisma.module"

@Module({
  imports: [PrismaModule],
  controllers: [SurahsController],
  providers: [SurahsService],
  exports: [SurahsService],
})
export class SurahsModule {}
