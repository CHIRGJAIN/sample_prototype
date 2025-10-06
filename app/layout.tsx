import type React from "react"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { AIAssistant } from "@/components/ai-assistant"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata = {
  title: "Lumière — Luxury Jewelry",
  description: "Discover timeless elegance with our curated collection of luxury jewelry",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body>
        {children}
        <AIAssistant />
      </body>
    </html>
  )
}
