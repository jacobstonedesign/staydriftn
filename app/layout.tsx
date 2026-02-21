import type { Metadata } from 'next'
import { Barlow_Condensed, Inter, Bebas_Neue } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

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
  keywords: ['drift school', 'drift experience', 'Okinawa', 'Japan', 'drift car rental', 'motorsport'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${bebasNeue.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <div className="pt-[80px]">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
