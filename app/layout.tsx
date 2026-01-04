import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist_Mono, Oswald } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const oswald = Oswald({
  variable: "--font-oswald",
  weight: ["700"],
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
      <body className={`${geistMono.variable} ${oswald.variable} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
