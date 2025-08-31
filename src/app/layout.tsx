import { AuthProvider } from "@//hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { Analytics } from "@vercel/analytics/next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import type { Metadata } from "next"
import type React from "react"
import { Suspense } from "react"
import "../styles/globals.css"

export const metadata: Metadata = {
  title: "CareerHub - Your Next Career Step Starts Here",
  description: "All-in-one career platform combining job preparation, job portal, and resume builder",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <Navbar />
          <Suspense fallback={null}>{children}</Suspense>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
