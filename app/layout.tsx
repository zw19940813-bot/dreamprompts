import type { Metadata } from 'next'
import { Analytics } from '@/components/analytics'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { siteDescription, siteName, siteTitle, siteUrl } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: '%s | ' + siteName },
  description: siteDescription,
  icons: { icon: '/brand-mark.png' },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Header />
        <main id="main-content" className="min-w-0">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
