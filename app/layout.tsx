import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { Header } from "@/components/header"

export const metadata: Metadata = {
  title: "PetCare Pro - Expert Care for Dogs & Cats",
  description:
    "Professional pet care guidance for feeding, training, and caring based on your pet's breed. Expert advice for dogs and cats.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <Header/>
          {children} 
          </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
