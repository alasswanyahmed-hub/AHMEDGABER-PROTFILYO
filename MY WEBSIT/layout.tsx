import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ahmed Gaber - Freelance Web Developer",
  description:
    "Professional freelancer specializing in website design, landing pages, and mobile app development. Modern, high-converting digital solutions.",
  generator: "v0.app",
  keywords: "web developer, freelancer, website design, landing pages, mobile apps, Ahmed Gaber",
  authors: [{ name: "Ahmed Gaber" }],
  openGraph: {
    title: "Ahmed Gaber - Freelance Web Developer",
    description: "Professional freelancer specializing in website design, landing pages, and mobile app development.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
