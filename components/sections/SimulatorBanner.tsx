import Image from 'next/image'
import FadeUp from '@/components/FadeUp'

export default function SimulatorBanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ borderTop: '3px solid #00d9ff' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-[1569/672] md:aspect-auto">
          <Image
            src="/images/Hero-bg-sim.png"
            alt="Mobile drift simulator van in Okinawa"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>

        {/* Content */}
        <div className="flex items-center bg-white px-6 py-12 sm:px-10 md:px-12 md:py-16 lg:px-20">
          <FadeUp>
            <span
              className="inline-block text-black text-xs font-bold px-4 py-1.5 uppercase tracking-wide mb-5"
              style={{
                backgroundColor: '#e8e8e8',
                borderRadius: '9999px',
                fontFamily: 'var(--font-body)',
              }}
            >
              NEW
            </span>

            <h2
              className="font-black uppercase text-black leading-[0.95] mb-8"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4vw, 56px)',
                letterSpacing: '0.5px',
              }}
            >
              Okinawa&apos;s Only
              <br />
              Mobile Drift/
              <br />
              Racing Simulator
            </h2>

            <a
              href="https://www.staydriftnsim.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink-glow inline-flex whitespace-nowrap"
              style={{ height: '52px', paddingLeft: '28px', paddingRight: '28px', fontSize: '15px', fontFamily: 'var(--font-body)' }}
            >
              VISIT SITE
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-2 flex-shrink-0">
                <path d="M3.33333 8H12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 3.33333L12.6667 8L8 12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
