import { schedule } from '@/lib/data'
import FadeUp from '@/components/FadeUp'

export default function Schedule() {
  return (
    <section id="schedule" className="bg-white py-20 px-4 relative overflow-hidden">
      {/* Top-left decoration */}
      <div className="absolute top-0 left-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-tl.svg" alt="" style={{ display: 'block' }} />
      </div>
      {/* Bottom-right decoration */}
      <div className="absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-br.svg" alt="" style={{ display: 'block' }} />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <FadeUp className="text-center mb-12">
          <h2
            className="font-black italic uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 7vw, 56px)', letterSpacing: '3.6px' }}
          >
            Drift Schedule (February)
          </h2>
        </FadeUp>

        {/* Mobile scroll hint */}
        <div className="md:hidden flex items-center justify-end gap-1 mb-2">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(0,0,0,0.45)' }}>Swipe to see full schedule</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </div>

        {/* Table — horizontally scrollable on mobile */}
        <FadeUp delay={100}>
        <div className="overflow-x-auto rounded-[12px]" style={{ border: '2.5px solid #00d9ff' }}>
          <div style={{ minWidth: '480px', backgroundColor: '#000000' }}>

            {/* Header row */}
            <div className="flex" style={{ backgroundColor: '#00d9ff' }}>
              <div className="px-5 py-3 flex items-center flex-shrink-0" style={{ width: 130 }}>
                <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '1px' }}>DATE</span>
              </div>
              <div className="px-3 py-3 flex items-center flex-shrink-0" style={{ width: 100 }}>
                <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '1px' }}>DAY</span>
              </div>
              <div className="px-3 py-3 flex items-center justify-center flex-1">
                <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '1px' }}>MORNING (9AM)</span>
              </div>
              <div className="px-3 py-3 flex items-center justify-center flex-1">
                <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '1px' }}>AFTERNOON (1PM)</span>
              </div>
            </div>

            {/* Rows */}
            {schedule.map((row, i) => (
              <div key={i}>
                <div className="flex">
                  <div className="flex items-center px-5 py-3 flex-shrink-0" style={{ width: 130 }}>
                    <span className="font-semibold text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}>{row.date}</span>
                  </div>
                  <div className="flex items-center px-3 py-3 flex-shrink-0" style={{ width: 100 }}>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.55)' }}>{row.day}</span>
                  </div>
                  <div className="flex items-center justify-center px-3 py-3 flex-1">
                    {row.morning === 'Drift session' ? (
                      <span
                        className="font-bold px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#000000', backgroundColor: '#00d9ff', whiteSpace: 'nowrap' }}
                      >
                        Drift session
                      </span>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.25)' }}>—</span>
                    )}
                  </div>
                  <div className="flex items-center justify-center px-3 py-3 flex-1">
                    {row.afternoon === 'Drift session' ? (
                      <span
                        className="font-bold px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#000000', backgroundColor: '#00d9ff', whiteSpace: 'nowrap' }}
                      >
                        Drift session
                      </span>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.25)' }}>—</span>
                    )}
                  </div>
                </div>
                {i < schedule.length - 1 && (
                  <div className="mx-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }} />
                )}
              </div>
            ))}

          </div>
        </div>

        </FadeUp>

        {/* Note */}
        <p className="text-left mt-3" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(0,0,0,0.5)' }}>
          Sessions run 09:00–12:00 and 13:00–16:00
        </p>
      </div>
    </section>
  )
}
