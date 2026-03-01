import { schedule } from '@/lib/data'
import FadeUp from '@/components/FadeUp'

const YEAR = 2026

const MONTH_NUM: Record<string, number> = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
  Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
}

const MONTH_FULL: Record<string, string> = {
  Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April',
  May: 'May', Jun: 'June', Jul: 'July', Aug: 'August',
  Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December',
}

const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Schedule() {
  const [monthStr] = schedule[0].date.split(' ')
  const monthNum = MONTH_NUM[monthStr]
  const daysInMonth = new Date(YEAR, monthNum, 0).getDate()
  const firstDayOfWeek = new Date(YEAR, monthNum - 1, 1).getDay()

  const sessionMap: Record<number, { am: boolean; pm: boolean }> = {}
  schedule.forEach(entry => {
    const dayNum = parseInt(entry.date.split(' ')[1])
    sessionMap[dayNum] = {
      am: entry.morning === 'Drift session',
      pm: entry.afternoon === 'Drift session',
    }
  })

  const cells: (number | null)[] = []
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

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

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <FadeUp className="text-center mb-10">
          <h2
            className="font-black italic uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 7vw, 56px)', letterSpacing: '3.6px' }}
          >
            {MONTH_FULL[monthStr]} Sessions
          </h2>
          <p className="mt-2" style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.45)' }}>
            09:00–12:00 &nbsp;·&nbsp; 13:00–16:00
          </p>
        </FadeUp>

        <FadeUp delay={100}>
          {/* Calendar card */}
          <div
            className="rounded-2xl overflow-hidden bg-white"
            style={{ border: '1px solid rgba(0,0,0,0.09)', boxShadow: '0 4px 32px rgba(0,0,0,0.07)' }}
          >
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-black/[0.06] px-1 pt-4 pb-2">
              {DAY_HEADERS.map((d, i) => (
                <div key={i} className="text-center">
                  <span
                    className="hidden sm:inline font-semibold uppercase"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.3)', letterSpacing: '0.8px' }}
                  >
                    {d}
                  </span>
                  <span
                    className="sm:hidden font-semibold uppercase"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'rgba(0,0,0,0.3)', letterSpacing: '0.5px' }}
                  >
                    {d.charAt(0)}
                  </span>
                </div>
              ))}
            </div>

            {/* Cells */}
            <div className="grid grid-cols-7 p-1 gap-0.5 sm:gap-1">
              {cells.map((day, i) => {
                if (!day) return <div key={i} />

                const session = sessionMap[day]
                const hasAM = session?.am ?? false
                const hasPM = session?.pm ?? false
                const isDrift = hasAM || hasPM

                return (
                  <div
                    key={i}
                    className="flex flex-col items-center py-1.5 sm:py-2 rounded-xl"
                    style={{ backgroundColor: isDrift ? 'rgba(0,217,255,0.06)' : 'transparent' }}
                  >
                    {/* Date circle */}
                    <div
                      className="flex items-center justify-center rounded-full"
                      style={{
                        width: 'clamp(26px, 7vw, 36px)',
                        height: 'clamp(26px, 7vw, 36px)',
                        backgroundColor: isDrift ? '#00d9ff' : 'transparent',
                      }}
                    >
                      <span
                        className="font-bold leading-none"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 'clamp(11px, 3vw, 15px)',
                          color: isDrift ? '#000000' : 'rgba(0,0,0,0.22)',
                          fontWeight: isDrift ? 800 : 500,
                        }}
                      >
                        {day}
                      </span>
                    </div>

                    {/* AM / PM pills — only on drift days */}
                    {isDrift && (
                      <div className="flex gap-0.5 mt-1">
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 'clamp(6px, 1.4vw, 9px)',
                            fontWeight: 700,
                            letterSpacing: '0.2px',
                            padding: '1px 3px',
                            borderRadius: '3px',
                            backgroundColor: hasAM ? '#000000' : 'transparent',
                            color: hasAM ? '#ffffff' : 'rgba(0,0,0,0.2)',
                            border: hasAM ? 'none' : '1px solid rgba(0,0,0,0.15)',
                          }}
                        >
                          AM
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 'clamp(6px, 1.4vw, 9px)',
                            fontWeight: 700,
                            letterSpacing: '0.2px',
                            padding: '1px 3px',
                            borderRadius: '3px',
                            backgroundColor: hasPM ? '#000000' : 'transparent',
                            color: hasPM ? '#ffffff' : 'rgba(0,0,0,0.2)',
                            border: hasPM ? 'none' : '1px solid rgba(0,0,0,0.15)',
                          }}
                        >
                          PM
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 border-t border-black/[0.06]"
              style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ backgroundColor: '#00d9ff' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.45)' }}>Drift available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '9px', fontWeight: 700, padding: '1px 4px', borderRadius: '3px', backgroundColor: '#000', color: '#fff' }}>AM</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '9px', fontWeight: 700, padding: '1px 4px', borderRadius: '3px', backgroundColor: '#000', color: '#fff' }}>PM</span>
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.45)' }}>Session available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '9px', fontWeight: 700, padding: '1px 4px', borderRadius: '3px', border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.2)' }}>AM</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '9px', fontWeight: 700, padding: '1px 4px', borderRadius: '3px', backgroundColor: '#000', color: '#fff' }}>PM</span>
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.45)' }}>Afternoon only</span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
