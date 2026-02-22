import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white text-black">
      {/* Top border */}
      <div className="h-[3px] bg-[#00d9ff]" />

      {/* Single consistent container for all footer content */}
      <div className="max-w-7xl mx-auto px-8">

        {/* Main row — logos align with hashtag text only */}
        <div className="pt-10 pb-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left — Big hashtag only */}
          <p
            className="uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 11vw, 150px)', letterSpacing: '3.6px', lineHeight: 1 }}
          >
            #staydriftn
          </p>

          {/* Right — 3 logos */}
          <div className="flex flex-wrap items-end gap-6 md:gap-8 flex-shrink-0">
            {/* STAYDRIFTN RENTALS logo */}
            <div className="relative flex-shrink-0" style={{ width: '150px', height: '95px' }}>
              <Image
                src="/images/footer-logo.png"
                alt="STAYDRIFTN Rentals"
                fill
                className="object-contain object-bottom"
              />
            </div>

            {/* SD circular sticker */}
            <div className="relative flex-shrink-0" style={{ width: '88px', height: '90px', transform: 'rotate(3.34deg)' }}>
              <Image
                src="/images/footer-sticker.png"
                alt="STAYDRIFTN"
                fill
                className="object-contain"
              />
            </div>

            {/* Partner logo (Ishikawa Kaitai) — breaks to new line on mobile */}
            <div className="relative flex-shrink-0 md:flex-shrink-0" style={{ width: '180px', height: '80px' }}>
              <Image
                src="/images/footer-partner.jpg"
                alt="Ishikawa Kaitai"
                fill
                className="object-contain object-bottom object-left"
              />
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p
          className="pb-6 pt-8 md:pt-0"
          style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.5)' }}
        >
          Drift School &amp; Experiences — Okinawa, Japan
        </p>

        {/* Bottom bar — same container, same left/right edges */}
        <div className="border-t border-black/10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: 'rgba(0,0,0,0.7)' }}
          >
            © STAYDRIFTN 2026 all rights reserved
          </p>
          <div
            className="flex gap-6"
            style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'rgba(0,0,0,0.7)' }}
          >
            <a href="#" className="hover:opacity-70 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Privacy policy</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
