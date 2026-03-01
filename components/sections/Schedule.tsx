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
      <div className="absolute top-0 left-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-tl.svg" alt="" style={{ display: 'block' }} />
      </div>
      <div className="absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 2 }}>
        <img src="/images/hero-corner-br.svg" alt="" style={{ display: 'block' }} />
      </div>

      <div className="max-w-3xl mx-auto">
        <FadeUp className="text-center mb-10">
          <h2
            className="font-black italic uppercase text-black leading-none whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 5.5vw, 56px)', letterSpacing: '3.6px' }}
          >
            Drift Schedule ({MONTH_FULL[monthStr]})
          </h2>
          <p className="mt-2" style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.4)' }}>
            Sessions run 09:00–12:00 and 13:00–16:00
          </p>
        </FadeUp>

        <FadeUp delay={100}>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 2px 24px rgba(0,0,0,0.06)' }}
          >
            {/* Day headers — black */}
            <div className="grid grid-cols-7" style={{ backgroundColor: '#000000' }}>
              {DAY_HEADERS.map((d, i) => (
                <div key={i} className="py-3 text-center">
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.5px' }}>
                    {d}
                  </span>
                </div>
              ))}
            </div>

            {/* Cells */}
            <div className="grid grid-cols-7">
              {cells.map((day, i) => {
                if (!day) return (
                  <div
                    key={i}
                    style={{
                      borderRight: '1px solid rgba(0,0,0,0.07)',
                      borderBottom: '1px solid rgba(0,0,0,0.07)',
                    }}
                  />
                )

                const session = sessionMap[day]
                const hasAM = session?.am ?? false
                const hasPM = session?.pm ?? false
                const isDrift = hasAM || hasPM

                return (
                  <div
                    key={i}
                    className="flex flex-col items-center py-3 sm:py-4"
                    style={{
                      borderRight: '1px solid rgba(0,0,0,0.07)',
                      borderBottom: '1px solid rgba(0,0,0,0.07)',
                    }}
                  >
                    {/* Date number */}
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(13px, 2.8vw, 20px)',
                        fontWeight: isDrift ? 700 : 400,
                        color: isDrift ? '#000000' : 'rgba(0,0,0,0.2)',
                        lineHeight: 1,
                      }}
                    >
                      {day}
                    </span>

                    {/* Two dots — AM and PM */}
                    {isDrift && (
                      <div className="flex gap-1 mt-2">
                        <div
                          className="rounded-full"
                          style={{
                            width: 'clamp(5px, 1.2vw, 8px)',
                            height: 'clamp(5px, 1.2vw, 8px)',
                            backgroundColor: hasAM ? '#00d9ff' : 'rgba(0,0,0,0.12)',
                          }}
                        />
                        <div
                          className="rounded-full"
                          style={{
                            width: 'clamp(5px, 1.2vw, 8px)',
                            height: 'clamp(5px, 1.2vw, 8px)',
                            backgroundColor: hasPM ? '#00d9ff' : 'rgba(0,0,0,0.12)',
                          }}
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-4 py-3 border-t border-black/[0.06]"
              style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d9ff' }} />
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d9ff' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>AM &amp; PM available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d9ff' }} />
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>AM only</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }} />
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d9ff' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>PM only</span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
