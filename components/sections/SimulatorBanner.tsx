import Image from 'next/image'
import FadeUp from '@/components/FadeUp'

export default function SimulatorBanner() {
  return (
    <section
      className="relative overflow-hidden flex items-center justify-center"
      style={{ width: '100%', aspectRatio: '1569 / 672', minHeight: '420px', borderTop: '3px solid #00d9ff' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/Hero-bg-sim.png"
          alt="Mobile drift simulator van in Okinawa"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.25) 45%, rgba(10,10,10,0.55) 100%)' }}
        />
      </div>

      {/* Content */}
      <FadeUp className="relative z-10 text-center px-4 w-full" style={{ maxWidth: '860px' }}>
        <span
          className="inline-block text-white text-xs font-bold px-3 py-1 uppercase tracking-wide mb-3 sm:mb-4"
          style={{
            backgroundColor: '#ec1968',
            borderRadius: '9999px',
            fontFamily: 'var(--font-body)',
          }}
        >
          NEW
        </span>

        <h2
          className="font-black italic uppercase text-white leading-none mb-6 sm:mb-8"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.7rem, 6.5vw, 64px)',
            letterSpacing: '1px',
            textShadow: '0px 3px 0px black',
          }}
        >
          Mobile Drift Simulator
          <br />
          Van in Okinawa
        </h2>

        <a
          href="https://www.staydriftnsim.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pink-glow inline-flex whitespace-nowrap"
          style={{ height: '52px', paddingLeft: '28px', paddingRight: '28px', fontSize: 'clamp(13px, 3vw, 15px)', fontFamily: 'var(--font-body)' }}
        >
          VISIT SITE
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-2 flex-shrink-0">
            <path d="M3.33333 8H12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 3.33333L12.6667 8L8 12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </FadeUp>
    </section>
  )
}
