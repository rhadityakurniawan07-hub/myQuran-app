import type { Metadata } from "next"
import { Inter } from "next/font/google"
import GlobalHeader from "@/components/layout/global-header"
import FloatingAudioPlayer from "@/components/audio/floating-player"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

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
                const root = document.documentElement;
                const saved = localStorage.getItem("myquran-theme");
                const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
                root.dataset.theme = dark ? "dark" : "light";
                root.classList.toggle("dark", dark);
                root.classList.toggle("light", !dark);
                root.classList.toggle("theme-dark", dark);
                root.classList.toggle("theme-light", !dark);
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <GlobalHeader />
        {children}
        <FloatingAudioPlayer />
      </body>
    </html>
  )
}
