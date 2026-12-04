import { Suspense } from "react"
import Link from "next/link"

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Suspense fallback={<div>Loading...</div>}>
        <Route path="/" element={<Dashboard />} />
      </Suspense>
    </main>
  )
}