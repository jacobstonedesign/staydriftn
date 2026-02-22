import Image from 'next/image'

export default function Tuition() {
  return (
    <section
      id="tuition"
      className="relative overflow-hidden flex items-center justify-center"
      style={{ minHeight: '715px' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/tuition-bg.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(13,13,13,0.5)' }} />
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-4 py-20"
        style={{ maxWidth: '784px' }}
      >
        <h2
          className="font-black italic uppercase text-white leading-none mb-6"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.8rem, 8vw, 72px)', letterSpacing: '3.6px' }}
        >
          1:1 TUITION
        </h2>
        <p
          className="font-medium mb-8"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '16px',
            lineHeight: '26px',
            color: '#ffffff',
          }}
        >
          Got your own car and want to level up your driving skills and build confidence behind the wheel? Have a professional instructor provide direct actionable feedback and tuition from inside and outside the car.
        </p>

        <div className="flex flex-col items-center gap-6">
          <p
            className="font-black italic uppercase text-white"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', letterSpacing: '3.6px' }}
          >
            FROM ¥15,000
          </p>
          <a
            href="#contact"
            className="btn-cyan-glow inline-flex"
            style={{ width: '260px', height: '52px', fontSize: '15px', fontFamily: 'var(--font-body)' }}
          >
            REQUEST BOOKING
            <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  )
}
