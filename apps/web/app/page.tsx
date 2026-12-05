import { Suspense } from "react"
import Dashboard from "./dashboard/page"

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Suspense fallback={<div>Loading...</div>}>
        <Dashboard />
      </Suspense>
    </main>
  )
}