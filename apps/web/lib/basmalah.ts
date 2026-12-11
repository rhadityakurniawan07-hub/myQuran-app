// Jika surah 1 atau 9, basmalah disembunyikan (tidak ada basmalah di kedua surah ini)
export function shouldShowBasmalah(nomorSurah: number): boolean {
  return nomorSurah !== 1 && nomorSurah !== 9
}