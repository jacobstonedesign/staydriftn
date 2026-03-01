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

const DAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const DAY_HEADERS_LONG = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Schedule() {
  const [monthStr] = schedule[0].date.split(' ')
  const monthNum = MONTH_NUM[monthStr]
  const daysInMonth = new Date(YEAR, monthNum, 0).getDate()
  const firstDayOfWeek = new Date(YEAR, monthNum - 1, 1).getDay()

  // Build session lookup: day number → AM/PM availability
  const sessionMap: Record<number, { am: boolean; pm: boolean }> = {}
  schedule.forEach(entry => {
    const dayNum = parseInt(entry.date.split(' ')[1])
    sessionMap[dayNum] = {
      am: entry.morning === 'Drift session',
      pm: entry.afternoon === 'Drift session',
    }
  })

  // Build flat grid of day numbers (null = empty padding cell)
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

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <FadeUp className="text-center mb-12">
          <h2
            className="font-black italic uppercase text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 7vw, 56px)', letterSpacing: '3.6px' }}
          >
            Drift Schedule ({MONTH_FULL[monthStr]})
          </h2>
        </FadeUp>

        <FadeUp delay={100}>
          {/* Calendar */}
          <div className="rounded-xl overflow-hidden" style={{ border: '2px solid rgba(0,0,0,0.85)' }}>

            {/* Day header row */}
            <div className="grid grid-cols-7" style={{ backgroundColor: '#000000' }}>
              {DAY_HEADERS.map((d, i) => (
                <div key={i} className="py-3 flex items-center justify-center">
                  <span className="hidden sm:block font-bold uppercase text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '1px' }}>
                    {DAY_HEADERS_LONG[i]}
                  </span>
                  <span className="sm:hidden font-bold uppercase text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.5px' }}>
                    {d}
                  </span>
                </div>
              ))}
            </div>

            {/* Calendar cells */}
            <div className="grid grid-cols-7">
              {cells.map((day, i) => {
                // Empty padding cell
                if (!day) {
                  return (
                    <div
                      key={i}
                      style={{
                        minHeight: '72px',
                        backgroundColor: 'rgba(0,0,0,0.02)',
                        borderRight: '1px solid rgba(0,0,0,0.07)',
                        borderBottom: '1px solid rgba(0,0,0,0.07)',
                      }}
                    />
                  )
                }

                const session = sessionMap[day]
                const hasAM = session?.am ?? false
                const hasPM = session?.pm ?? false
                const isDrift = hasAM || hasPM

                return (
                  <div
                    key={i}
                    className="p-1.5 sm:p-2 flex flex-col"
                    style={{
                      minHeight: '72px',
                      backgroundColor: isDrift ? 'rgba(0,217,255,0.07)' : '#ffffff',
                      borderRight: '1px solid rgba(0,0,0,0.07)',
                      borderBottom: '1px solid rgba(0,0,0,0.07)',
                    }}
                  >
                    {/* Date number */}
                    <span
                      className="font-bold leading-none mb-1"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(11px, 2.5vw, 14px)',
                        color: isDrift ? '#000000' : 'rgba(0,0,0,0.18)',
                      }}
                    >
                      {day}
                    </span>

                    {/* AM / PM pills */}
                    {isDrift && (
                      <div className="flex flex-col gap-0.5">
                        {hasAM && (
                          <span
                            className="font-bold text-black text-center rounded"
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: 'clamp(7px, 1.6vw, 10px)',
                              backgroundColor: '#00d9ff',
                              padding: '1px 2px',
                              lineHeight: '1.5',
                              letterSpacing: '0.3px',
                            }}
                          >
                            AM
                          </span>
                        )}
                        {hasPM && (
                          <span
                            className="font-bold text-black text-center rounded"
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: 'clamp(7px, 1.6vw, 10px)',
                              backgroundColor: '#00d9ff',
                              padding: '1px 2px',
                              lineHeight: '1.5',
                              letterSpacing: '0.3px',
                            }}
                          >
                            PM
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend + note */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded flex-shrink-0"
                style={{ backgroundColor: 'rgba(0,217,255,0.2)', border: '1px solid rgba(0,217,255,0.6)' }}
              />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(0,0,0,0.45)' }}>
                Drift session available
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(0,0,0,0.45)' }}>
              Sessions run 09:00–12:00 and 13:00–16:00
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
