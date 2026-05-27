import FadeUp from '@/components/FadeUp'

export default function ScheduleComingSoon() {
  return (
    <section id="schedule" className="bg-white py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-tl.svg" alt="" style={{ display: 'block' }} />
      </div>
      <div className="absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-br.svg" alt="" style={{ display: 'block' }} />
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <FadeUp>
          <h2
            className="font-black italic uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 5.5vw, 56px)', letterSpacing: '3.6px' }}
          >
            Programme Update
          </h2>
          <p className="mt-4 mx-auto" style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(0,0,0,0.5)', maxWidth: '480px', lineHeight: 1.7 }}>
            We&apos;re revamping our sessions to bring you an even better experience on track. Dates coming soon — get in touch to register your interest or ask about availability.
          </p>
          <a
            href="#contact"
            className="inline-block mt-8 px-8 py-4 font-black italic uppercase tracking-widest text-white"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', backgroundColor: '#000', borderRadius: '4px', letterSpacing: '2px' }}
          >
            Get in Touch
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
