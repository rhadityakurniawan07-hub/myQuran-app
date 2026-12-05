import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { SurahsModule } from "./modules/surahs/surahs.module"
import { AyahsModule } from "./modules/ayahs/ayahs.module"
import { PrismaModule } from "./prisma/prisma.module"
import { SeedsModule } from "./modules/seeds/seeds.module"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    SurahsModule,
    AyahsModule,
    SeedsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
