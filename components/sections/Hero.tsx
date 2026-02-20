export default function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="/video/hero.mp4"
      />

      {/* Fallback gradient (shown when no video) */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-black" />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Decorative cyan diagonal slashes */}
      <div
        className="absolute left-0 top-0 h-full w-16 opacity-20 hidden md:block"
        style={{
          background: 'repeating-linear-gradient(60deg, #00E5FF 0, #00E5FF 2px, transparent 0, transparent 20px)',
        }}
      />
      <div
        className="absolute right-0 bottom-0 h-64 w-16 opacity-20 hidden md:block"
        style={{
          background: 'repeating-linear-gradient(60deg, #00E5FF 0, #00E5FF 2px, transparent 0, transparent 20px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1
          className="text-5xl sm:text-7xl lg:text-8xl font-black italic uppercase text-white leading-none mb-6"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          DRIFT SCHOOL AND EXPERIENCES
        </h1>

        {/* Location row */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span
            className="text-[#00E5FF] text-lg sm:text-xl uppercase tracking-widest font-bold"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Okinawa, Japan
          </span>
        </div>

        <a
          href="#experiences"
          className="btn-cyan inline-block px-10 py-4 text-xl uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          BOOK NOW →
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 10l5 5 5-5" />
        </svg>
      </div>
    </section>
  )
}
