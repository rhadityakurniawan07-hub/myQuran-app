import { Module } from "@nestjs/common"
import { AyahsController } from "./ayahs.controller"
import { AyahsService } from "./ayahs.service"
import { PrismaModule } from "../../prisma/prisma.module"

@Module({
  imports: [PrismaModule],
  controllers: [AyahsController],
  providers: [AyahsService],
  exports: [AyahsService],
})
export class AyahsModule {}
