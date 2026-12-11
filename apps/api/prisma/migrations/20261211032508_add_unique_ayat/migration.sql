/*
  Warnings:

  - A unique constraint covering the columns `[surahId,nomorAyat]` on the table `Ayah` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
CREATE SEQUENCE ayah_id_seq;
ALTER TABLE "Ayah" ADD COLUMN     "audio" TEXT,
ALTER COLUMN "id" SET DEFAULT nextval('ayah_id_seq');
ALTER SEQUENCE ayah_id_seq OWNED BY "Ayah"."id";

-- AlterTable
CREATE SEQUENCE surah_id_seq;
ALTER TABLE "Surah" ADD COLUMN     "arti" TEXT,
ADD COLUMN     "audioFull" TEXT,
ALTER COLUMN "id" SET DEFAULT nextval('surah_id_seq');
ALTER SEQUENCE surah_id_seq OWNED BY "Surah"."id";

-- CreateIndex
CREATE UNIQUE INDEX "Ayah_surahId_nomorAyat_key" ON "Ayah"("surahId", "nomorAyat");
