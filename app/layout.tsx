import type { Metadata } from 'next'
import { Barlow_Condensed, Inter, Bebas_Neue } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'StayDriftn | Drift School & Experiences — Okinawa, Japan',
  description: 'Experience the thrill of drifting at Motor Sports Multifield Okinawa. Drift experiences, school sessions LVL 1 & 2, 1:1 tuition, and drift car rentals.',
  keywords: ['drift school', 'drift experience', 'Okinawa', 'Japan', 'drift car rental', 'motorsport', 'staydriftn', 'drifting okinawa'],
  metadataBase: new URL('https://staydriftn.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'StayDriftn | Drift School & Experiences — Okinawa, Japan',
    description: 'Experience the thrill of drifting at Motor Sports Multifield Okinawa. Drift experiences, school sessions LVL 1 & 2, 1:1 tuition, and drift car rentals.',
    url: 'https://staydriftn.com',
    siteName: 'StayDriftn',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'StayDriftn — Drift School and Experiences, Okinawa Japan',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StayDriftn | Drift School & Experiences — Okinawa, Japan',
    description: 'Experience the thrill of drifting at Motor Sports Multifield Okinawa. Drift experiences, school sessions LVL 1 & 2, 1:1 tuition, and drift car rentals.',
    images: ['/images/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: 'StayDriftn',
    description: 'Drift school and experiences at Motor Sports Multifield Okinawa. Sessions for all skill levels including drift experience, school LVL 1 & 2, 1:1 tuition, and car rentals.',
    url: 'https://staydriftn.com',
    telephone: null,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '152-8 Kurashiki',
      addressLocality: 'Okinawa',
      postalCode: '904-2145',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.4833,
      longitude: 127.9167,
    },
    image: 'https://staydriftn.com/images/og-image.png',
    sameAs: ['https://www.instagram.com/staydriftn_rentals'],
    priceRange: '¥¥',
  }

  return (
    <html lang="en" className={`${barlowCondensed.variable} ${bebasNeue.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <div className="pt-[80px]">
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
