export default function Footer() {
  return (
    <footer className="bg-white text-black border-t border-gray-200">
      {/* Main footer row */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Left — Brand */}
        <div>
          <p
            className="text-5xl sm:text-6xl font-black uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            #STAYDRIFTN
          </p>
          <p
            className="text-gray-400 text-sm mt-2"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Drift School & Experiences — Okinawa, Japan
          </p>
        </div>

        {/* Right — Logo marks */}
        <div className="flex items-center gap-4">
          {/* STAYDRIFTN RENTALS badge */}
          <div
            className="border-2 border-black px-3 py-2 relative overflow-hidden"
            style={{ clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' }}
          >
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 6px)',
                backgroundSize: '6px 6px',
              }}
            />
            <span
              className="relative text-black font-black uppercase tracking-widest text-xs"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              RENTALS
            </span>
          </div>

          {/* SD circular badge */}
          <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center">
            <span
              className="text-black font-black text-sm uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              SD
            </span>
          </div>

          {/* Ishikawa Kaitai placeholder */}
          <div className="w-12 h-12 rounded-lg border-2 border-gray-200 flex items-center justify-center">
            <span
              className="text-gray-400 font-black text-xs uppercase text-center leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              IK
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-400">
          <p style={{ fontFamily: 'var(--font-body)' }}>
            © STAYDRIFTN 2026 all rights reserved
          </p>
          <div className="flex gap-6" style={{ fontFamily: 'var(--font-body)' }}>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors">Privacy policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
