import Image from 'next/image'
import FadeUp from '@/components/FadeUp'

export default function SimulatorBanner() {
  return (
    <section
      className="relative overflow-hidden flex items-center justify-center"
      style={{ minHeight: '480px', borderTop: '3px solid #00d9ff' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/Hero-bg-sim.png"
          alt="Mobile drift simulator van in Okinawa"
          fill
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.3) 50%, rgba(10,10,10,0.6) 100%)' }}
        />
      </div>

      {/* Content */}
      <FadeUp className="relative z-10 text-center px-4 py-16" style={{ maxWidth: '784px' }}>
        <span
          className="inline-block text-white text-xs font-bold px-3 py-1 uppercase tracking-wide mb-4"
          style={{
            backgroundColor: '#ec1968',
            borderRadius: '9999px',
            fontFamily: 'var(--font-body)',
          }}
        >
          NEW
        </span>

        <h2
          className="font-black italic uppercase text-white leading-none mb-8"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.9rem, 5.5vw, 56px)',
            letterSpacing: '1.5px',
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
          className="btn-pink-glow inline-flex"
          style={{ width: '220px', height: '52px', fontSize: '15px', fontFamily: 'var(--font-body)' }}
        >
          VISIT SITE
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-2">
            <path d="M3.33333 8H12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 3.33333L12.6667 8L8 12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </FadeUp>
    </section>
  )
}
