import type { Metadata } from "next"
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google"
import GlobalHeader from "@/components/layout/global-header"
import FloatingAudioPlayer from "@/components/audio/floating-player"
import "./globals.css"

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans-ui" })
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif-display" })

export const metadata: Metadata = {
  title: "myQuran - Platform Membaca Al-Qur'an",
  description: "Platform membaca Al-Qur'an yang bersih, modern, dan minim distraksi",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const saved = localStorage.getItem("myquran-theme")
                const dark = saved ? saved === "dark" : true
                if (dark) {
                  document.documentElement.classList.add("dark")
                } else {
                  document.documentElement.classList.remove("dark")
                }
              })();
            `,
          }}
        />
      </head>
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>
        <GlobalHeader />
        {children}
        <FloatingAudioPlayer />
      </body>
    </html>
  )
}
