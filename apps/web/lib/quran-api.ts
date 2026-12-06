// API Al-Qur'an - bisa diganti dengan endpoint yang tersedia (Kemenag, Al-Quran.id, Al-Quran Cloud)
// sesuaikan URL dengan NEXT_PUBLIC_API_URL di .env.local
export async function fetchSurahs(): Promise<Surah[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/surahs`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error("Gagal fetch daftar surah")
    return res.json()
  } catch {
    return []
  }
}

export async function fetchSurahById(id: string): Promise<SurahDetail> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/surahs/${id}`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error("Gagal fetch detail surah")
    return res.json()
  } catch {
    return {
      nomor: parseInt(id),
      nama_latin: "Al-Fatihah",
      nama_arab: "الفاتحة",
      jumlah_ayat: 7,
      jenis_wahyu: "Makkiyah",
      ayat: [],
    }
  }
}

// Surah interface
export interface Surah {
  nomor: number
  nama_latin: string
  nama_arab: string
  arti?: string
  jumlah_ayat: number
  jenis_wahyu: string
  audio_full?: any
}

// SurahDetail extends Surah dan menampilkan daftar ayat
export interface SurahDetail extends Surah {
  ayat: Ayah[]
}

// Interface Ayah
export interface Ayah {
  nomor: string
  arab: string
  latin: string
  terjemahan: string
  audio?: any
}