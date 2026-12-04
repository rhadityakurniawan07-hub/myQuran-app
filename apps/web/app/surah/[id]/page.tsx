import { Suspense } from "react"
import Link from "next/link"

interface Ayah {
  nomor: string
  latin: string
  arab: string
  terjemahan: string
}

interface Surah {
  nomor: number
  nama_latin: string
  nama_arab: string
  jumlah_ayat: number
  jenis_wahyu: string
}

export default function SurahDetail() {
  // Ambil parameter ID dari URL
  const { searchParams } = useSearchParams()
  const id = searchParams.get("id") || "1"
  const judul = searchParams.get("judul") || "Al-Fatihah"

  // Data dummy untuk surah (akan digantikan dengan API fetch)
  const surahData: Surah = {
    nomor: parseInt(id),
    nama_latin: "Al-Fatihah",
    nama_arab: "الفاتحة",
    jumlah_ayat: 7,
    jenis_wahyu: "Makkiyah",
  }

  // Data ayat dummy
  const ayatData: Ayah[] = Array.from({ length: 7 }, (_, i) => ({
    nomor: `${id}:${i + 1}`,
    latin: "Bismillah ir-Rahman ir-Rahim",
    arab: "بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ",
    terjemahan: "Dengan nama Allah, Yang Maha Pengasih, Maha Penyayang",
  }))

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Suspense fallback={<div>Loading...</div>}>
        {/* Header Surah */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">1. Al-Fatihah</h1>
              <span className="text-sm text-green-400 badge bg-green-600 text-xs font-medium px-2 py-1 rounded">Makkiyah • 7 Ayat</span>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 10l-3-8m6 3l-3-8m0 0l3 3m-3-3l3-3" />
                </svg>
              </Link>
              <div className="relative">
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2h2a2 2 0 002 2v6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10v6l4 3" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <section className="max-w-7xl mx-auto p-6">
          {/* Surah Info */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-2">Surah Al-Fatihah</h2>
            <p className="text-gray-400">Jenis Wahyu: Makkiyah • Ayat: 7</p>
          </div>

          {/* Ayat Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ayatData.map((ayat) => (
              <div
                key={ayat.nomor}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{ayat.nomor}</h3>
                    <p className="text-sm text-gray-400">Ayat {ayat.nomor.split(":")[1]}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-green-600/20 transition-colors">
                      <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9 2" />
                      </svg>
                    </button>
                    <button className="p-2 rounded-lg hover:bg-red-500/20 transition-colors">
                      <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18M12 6l0 6m0 0l6.01-6M6 6l0 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Ayat Content */}
                <div className="mt-4 space-y-3">
                  {/* Teks Arab - Rata Kanan */}
                  <div className="text-right">
                    <p className="text-3xl font-medium arabic-font text-right">{ayat.arab}</p>
                  </div>

                  {/* Teks Latin - Miring, Rata Kiri */}
                  <div className="mt-3">
                    <p className="italic text-lg text-gray-300 line-through">
                      {ayat.latin}
                    </p>
                  </div>

                  {/* Teks Terjemahan - Rata Kiri */}
                  <div>
                    <p className="text-base text-white">{ayat.terjemahan}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Suspense>
    </main>
  )
}

// Hook sederhana untuk searchParams di Server Component
function useSearchParams() {
  const [params, setParams] = React.useState(searchParamsFromUrl())
  React.useEffect(() => {
    const handler = () => setParams(searchParamsFromUrl())
    window.addEventListener("popstate", handler)
    return () => window.removeEventListener("popstate", handler)
  }, [])
  return params
}

function searchParamsFromUrl() {
  // Simplified - in production use next/navigation useSearchParams
  return new URLSearchParams(window.location.search)
}

// CSS untuk font Arab
const style = document.createElement("style")
style.textContent = `
  .arabic-font {
    font-family: "Amiri", "KFGQPC Uthman Naskh", serif;
    direction: rtl;
    text-align: right;
  }
`
document.head.appendChild(style)