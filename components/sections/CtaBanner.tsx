export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-28 text-center bg-black">
      {/* Tiled skid-mark pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/cta-pattern.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '305px 305px',
        }}
      />

      {/* Subtle dark vignette so text pops */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 px-4">
        <h2
          className="font-black italic uppercase text-white mb-4 leading-none"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 7vw, 80px)', letterSpacing: '3.6px' }}
        >
          READY TO DRIFT?
        </h2>
        <p
          className="text-white mb-10 font-medium"
          style={{ fontFamily: 'var(--font-body)', fontSize: '16px', opacity: 0.9 }}
        >
          Book your experience or rental today.
        </p>
        <a
          href="#contact"
          className="btn-cyan-glow inline-flex"
          style={{ fontFamily: 'var(--font-body)', height: '56px', width: '260px', fontSize: '16px' }}
        >
          BOOK NOW
          <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4 ml-2" />
        </a>
      </div>
    </section>
  )
}
