import { schedule } from '@/lib/data'

const stripeStyle = {
  position: 'absolute' as const,
  inset: 0,
  background: '#00d9ff',
}

export default function Schedule() {
  return (
    <section id="schedule" className="bg-white py-20 px-4 relative overflow-hidden">
      {/* Top-left racing stripe */}
      <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: 52, zIndex: 2 }}>
        <div style={{ ...stripeStyle, clipPath: 'polygon(0 0, 72% 0, 60% 100%, 0 100%)', opacity: 0.9 }} />
        <div style={{ ...stripeStyle, clipPath: 'polygon(27% 0, 100% 0, 100% 70%, 40% 70%)', opacity: 0.5 }} />
      </div>
      {/* Top-right racing stripe */}
      <div className="absolute top-0 right-0 w-full pointer-events-none" style={{ height: 52, zIndex: 2 }}>
        <div style={{ ...stripeStyle, clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 40% 100%)', opacity: 0.9 }} />
        <div style={{ ...stripeStyle, clipPath: 'polygon(0 0, 60% 0, 73% 70%, 0 70%)', opacity: 0.5 }} />
      </div>
      {/* Bottom-right racing stripe */}
      <div className="absolute bottom-0 right-0 w-full pointer-events-none" style={{ height: 52, zIndex: 2 }}>
        <div style={{ ...stripeStyle, clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 28% 100%)', opacity: 0.9 }} />
        <div style={{ ...stripeStyle, clipPath: 'polygon(0 30%, 60% 30%, 73% 100%, 0 100%)', opacity: 0.5 }} />
      </div>
      {/* Bottom-left racing stripe */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none" style={{ height: 52, zIndex: 2 }}>
        <div style={{ ...stripeStyle, clipPath: 'polygon(0 0, 60% 0, 72% 100%, 0 100%)', opacity: 0.9 }} />
        <div style={{ ...stripeStyle, clipPath: 'polygon(27% 30%, 100% 30%, 100% 100%, 40% 100%)', opacity: 0.5 }} />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="font-black italic uppercase text-black leading-none whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 56px)', letterSpacing: '3.6px' }}
          >
            Drift Schedule (January)
          </h2>
        </div>

        {/* Table */}
        <div className="rounded-[12px] overflow-hidden border-[3px] border-[#00d9ff]" style={{ backgroundColor: '#000000' }}>
          {/* Header row — cyan bar with skewed first/last cells */}
          <div className="flex" style={{ backgroundColor: '#00d9ff', overflow: 'hidden' }}>
            {/* DATE — skewed right edge */}
            <div
              className="flex items-center px-5 py-4 flex-shrink-0 relative"
              style={{ width: 160, overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', inset: 0,
                background: '#00d9ff',
                transformOrigin: 'bottom right',
                transform: 'skewX(-6deg)',
                right: '-12px',
              }} />
              <span className="relative font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', letterSpacing: '1px', zIndex: 1 }}>DATE</span>
            </div>
            {/* DAY */}
            <div className="flex items-center justify-center px-3 py-4 flex-shrink-0" style={{ width: 120, backgroundColor: '#00d9ff' }}>
              <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', letterSpacing: '1px' }}>DAY</span>
            </div>
            {/* MORNING */}
            <div className="flex items-center justify-center px-3 py-4 flex-1" style={{ backgroundColor: '#00d9ff' }}>
              <span className="font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', letterSpacing: '1px' }}>MORNING (9AM)</span>
            </div>
            {/* AFTERNOON — skewed left edge */}
            <div className="flex items-center justify-center px-3 py-4 flex-1 relative" style={{ overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: '#00d9ff',
                transformOrigin: 'bottom left',
                transform: 'skewX(6deg)',
                left: '-12px',
              }} />
              <span className="relative font-bold text-black uppercase" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', letterSpacing: '1px', zIndex: 1 }}>AFTERNOON (1PM)</span>
            </div>
          </div>

          {/* Rows */}
          <div className="flex flex-col px-1 py-3">
            {schedule.map((row, i) => (
              <div key={i}>
                <div className="flex">
                  <div className="flex items-center px-5 py-2 flex-shrink-0" style={{ width: 160 }}>
                    <span className="font-semibold text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}>{row.date}</span>
                  </div>
                  <div className="flex items-center justify-center px-3 py-2 flex-shrink-0" style={{ width: 120 }}>
                    <span className="font-semibold text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}>{row.day}</span>
                  </div>
                  <div className="flex items-center justify-center px-3 py-2 flex-1">
                    {row.morning === 'Drift session' ? (
                      <span
                        className="font-semibold px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#000000', backgroundColor: '#00d9ff' }}
                      >
                        Drift session
                      </span>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>—</span>
                    )}
                  </div>
                  <div className="flex items-center justify-center px-3 py-2 flex-1">
                    {row.afternoon === 'Drift session' ? (
                      <span
                        className="font-semibold px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#000000', backgroundColor: '#00d9ff' }}
                      >
                        Drift session
                      </span>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>—</span>
                    )}
                  </div>
                </div>
                {i < schedule.length - 1 && (
                  <div className="border-t mx-1 mt-1" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <p className="text-left mt-3" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(0,0,0,0.55)' }}>
          Sessions run 09:00–12:00 and 13:00–16:00
        </p>
      </div>
    </section>
  )
}
