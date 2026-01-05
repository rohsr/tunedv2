import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist_Mono, Oswald, Trispace as Impact, Antonio, Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { AuthProvider } from "@/lib/auth-context"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const oswald = Oswald({
  variable: "--font-oswald",
  weight: ["700"],
  subsets: ["latin"],
})

const impact = Impact({
  variable: "--font-impact",
  weight: ["400"],
  subsets: ["latin"],
})

const antonio = Antonio({
  variable: "--font-antonio",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Tuned Music Group",
  description: "Discover and elevate exceptional music talent",
  generator: "v0.app",
  icons: {
    icon: "/favicon.ico",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistMono.variable} ${oswald.variable} ${impact.variable} ${antonio.variable} ${inter.variable} antialiased`}
      >
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
