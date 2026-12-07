import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Novaris Consulting Group | Enterprise Technology & IT Consulting',
    template: '%s | Novaris Consulting Group',
  },
  description: 'Novaris Consulting Group helps government agencies and enterprises modernize technology, transform business processes, and deliver complex IT initiatives.',
  metadataBase: new URL('https://novarisconsultinggroup.us'),
  openGraph: {
    title: 'Novaris Consulting Group | Enterprise Technology & IT Consulting',
    description: 'Practical technology expertise for complex business and public-sector challenges.',
    url: 'https://novarisconsultinggroup.us',
    siteName: 'Novaris Consulting Group',
    type: 'website',
  },
  icons: {
    icon: '/images/novaris-logo-mark.webp',
    apple: '/images/novaris-logo-mark.webp',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
