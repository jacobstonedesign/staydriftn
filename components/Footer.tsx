import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white text-black">
      {/* Top border */}
      <div className="h-[3px] bg-[#00d9ff]" />

      {/* Single consistent container for all footer content */}
      <div className="max-w-7xl mx-auto px-8">

        {/* Main row */}
        <div className="py-10 flex flex-col md:flex-row items-end justify-between gap-8">

          {/* Left — Big hashtag, left-aligns with copyright below */}
          <div>
            <p
              className="uppercase text-black leading-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 11vw, 150px)', letterSpacing: '3.6px', lineHeight: 1 }}
            >
              #staydriftn
            </p>
            <p
              className="mt-2"
              style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.5)' }}
            >
              Drift School &amp; Experiences — Okinawa, Japan
            </p>
          </div>

          {/* Right — 3 logos, equally spaced, right edge flush with container */}
          <div className="flex items-end justify-between gap-0 flex-shrink-0" style={{ width: 480 }}>
            {/* STAYDRIFTN RENTALS logo */}
            <div className="flex flex-col items-center justify-end" style={{ flex: 1 }}>
              <div className="relative" style={{ width: '150px', height: '95px' }}>
                <Image
                  src="/images/footer-logo.png"
                  alt="STAYDRIFTN Rentals"
                  fill
                  className="object-contain object-bottom"
                />
              </div>
            </div>

            {/* SD circular sticker */}
            <div className="flex flex-col items-center justify-end" style={{ flex: 1 }}>
              <div className="relative" style={{ width: '88px', height: '90px', transform: 'rotate(3.34deg)' }}>
                <Image
                  src="/images/footer-sticker.png"
                  alt="STAYDRIFTN"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Partner logo (Ishikawa Kaitai) */}
            <div className="flex flex-col items-end justify-end" style={{ flex: 1 }}>
              <div className="relative" style={{ width: '160px', height: '70px' }}>
                <Image
                  src="/images/footer-partner.png"
                  alt="Ishikawa Kaitai"
                  fill
                  className="object-contain object-bottom object-right"
                />
              </div>
            </div>
          </div>
        </div>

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
