export default function Tuition() {
  return (
    <section
      id="tuition"
      className="relative min-h-[500px] flex items-center justify-center overflow-hidden"
    >
      {/* Background fallback */}
      <div className="absolute inset-0 bg-zinc-900" />

      {/* Background image overlay attempt */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/tuition-bg.jpg')" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-20">
        <p
          className="text-[#00E5FF] text-sm uppercase tracking-widest font-bold mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Private Coaching
        </p>
        <h2
          className="text-5xl sm:text-6xl font-black italic uppercase text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          1:1 TUITION
        </h2>
        <p
          className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl mx-auto"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Get one-on-one instruction tailored entirely to your goals. Whether you want to master a specific technique or fast-track your progression, our dedicated sessions give you the focused attention you need to level up faster.
        </p>
        <p
          className="text-[#00E5FF] text-3xl font-black italic uppercase mb-8"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          FROM ¥30,000
        </p>
        <a
          href="#contact"
          className="btn-outline inline-block px-10 py-4 text-lg uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          REQUEST BOOKING →
        </a>
      </div>
    </section>
  )
}
