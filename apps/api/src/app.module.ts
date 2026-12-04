import { Module } from "@nestjs/common"
import { SurahsModule } from "./modules/surahs/surahs.module"
import { AyahsModule } from "./modules/ayahs/ayahs.module"

@Module({
  imports: [SurahsModule, AyahsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}