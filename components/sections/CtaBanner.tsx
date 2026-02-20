export default function CtaBanner() {
  return (
    <section className="bg-black relative overflow-hidden py-24 text-center">
      {/* Paint-stroke background effect */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(0, 229, 255, 0.08) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(57, 255, 20, 0.05) 0%, transparent 60%)
          `,
        }}
      />

      {/* Diagonal stripe accents */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, #00E5FF 0, #00E5FF 1px, transparent 0, transparent 40px)',
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 px-4">
        <h2
          className="text-5xl sm:text-7xl font-black italic uppercase text-white mb-4 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          READY TO DRIFT?
        </h2>
        <p
          className="text-gray-400 text-lg mb-10"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Book your experience or rental today.
        </p>
        <a
          href="#contact"
          className="btn-cyan inline-block px-10 py-4 text-xl uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          BOOK NOW →
        </a>
      </div>
    </section>
  )
}
