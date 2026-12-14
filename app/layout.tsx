import type React from "react"
import type { Metadata, Viewport } from "next"
import { Schibsted_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "next-themes"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { NowPlayingPill } from "@/components/now-playing-pill"
import { DATA } from "@/data/resume"
import "florii/styles.css"
import "./globals.css"

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" })

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | ${DATA.headline}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: ["Full-Stack Developer", "MERN", "Web3", "React", "Next.js", "TypeScript", "Solidity", "AI"],
  authors: [{ name: DATA.name }],
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-light-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    shortcut: "/icon-light-32x32.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: `${DATA.name} | ${DATA.headline}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name} Portfolio`,
    images: [{ url: DATA.avatarUrl }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${DATA.name} | ${DATA.headline}`,
    description: DATA.description,
    images: [DATA.avatarUrl],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e8e3" },
    { media: "(prefers-color-scheme: dark)", color: "#161412" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${schibsted.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <SiteHeader />
          <main id="main-content" className="mx-auto max-w-2xl px-5">
            {children}
          </main>
          <Footer />
          <NowPlayingPill />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
