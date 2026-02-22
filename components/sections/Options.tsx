import { options } from '@/lib/data'
import FadeUp from '@/components/FadeUp'

export default function Options() {
  return (
    <section
      id="experiences"
      className="py-20 px-4"
      style={{
        backgroundColor: '#ffffff',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 lg:px-16">
        {/* Header */}
        <FadeUp className="text-center mb-16">
          <h2
            className="font-black italic uppercase text-black mb-4 leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.8rem, 8vw, 72px)', letterSpacing: '3.6px' }}
          >
            Options for All Skill Levels
          </h2>
          <p className="text-black text-base" style={{ fontFamily: 'var(--font-body)' }}>
            Choose the session that works for you
          </p>
        </FadeUp>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {options.map((option, i) => {
            const isDark = option.dark

            return (
              <FadeUp key={option.id} delay={i * 120}>
              <div
                className="relative rounded-[14px] flex flex-col"
                style={{
                  border: '2px solid',
                  borderColor: isDark ? 'rgba(0,217,255,0.3)' : 'rgba(0,0,0,0.8)',
                  background: isDark
                    ? 'radial-gradient(circle at 50% 50%, rgba(0,28,55,1) 0%, rgba(0,15,30,1) 100%)'
                    : '#ffffff',
                  minHeight: '480px',
                  overflow: 'hidden',
                }}
              >
                {/* RECOMMENDED badge */}
                {option.recommended && (
                  <span
                    className="absolute top-4 right-4 text-black text-xs font-bold px-3 py-1 uppercase tracking-wide"
                    style={{
                      backgroundColor: '#69fd45',
                      borderRadius: '9999px',
                      boxShadow: '0px 10px 15px 0px rgba(0,0,0,0.1), 0px 4px 6px 0px rgba(0,0,0,0.1)',
                      fontFamily: 'var(--font-body)',
                      zIndex: 1,
                    }}
                  >
                    RECOMMENDED
                  </span>
                )}

                {/* Icon */}
                <div
                  className="mt-8 ml-6 flex items-center justify-center rounded-2xl flex-shrink-0"
                  style={{
                    width: 56,
                    height: 56,
                    border: '1px solid rgba(0,217,255,0.3)',
                    background: 'linear-gradient(135deg, rgba(0,217,255,0.2) 0%, rgba(0,217,255,0.05) 100%)',
                  }}
                >
                  <img
                    src={option.icon === 'lightning' ? '/icons/icon-drift.svg' : '/icons/icon-school.svg'}
                    alt=""
                    className="w-7 h-7"
                  />
                </div>

                {/* Title + price */}
                <div className="px-6 mt-4 flex flex-col gap-1">
                  <h3
                    className="uppercase font-black leading-none whitespace-nowrap"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '30px',
                      letterSpacing: '0.5px',
                      color: isDark ? '#ffffff' : '#000000',
                    }}
                  >
                    {option.title}
                  </h3>
                  <p
                    className="font-black italic"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '24px',
                      color: isDark ? '#00d9ff' : '#000000',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {option.flatRate ? option.from : `FROM ${option.from}`}
                  </p>
                </div>

                {/* Description */}
                <div className="px-6 mt-3">
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.7)',
                      fontSize: '14px',
                      lineHeight: '22px',
                    }}
                  >
                    {option.description}
                  </p>
                </div>

                {/* Features — flex-1 so CTA is pushed to bottom */}
                <ul className="flex flex-col gap-1 px-6 mt-4">
                  {option.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <img src="/icons/icon-check.svg" alt="" className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '14px',
                          lineHeight: '22px',
                          color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.7)',
                        }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA — always at bottom */}
                <div className="px-6 pb-6 pt-5">
                  <a
                    href="#pricing"
                    className="flex items-center justify-center gap-2 w-full"
                    style={{
                      backgroundColor: isDark ? '#ffffff' : '#00d9ff',
                      color: '#000000',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 700,
                      fontSize: '15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(0,0,0,0.3)',
                      height: '44px',
                    }}
                  >
                    VIEW PRICING
                    <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4" />
                  </a>
                </div>
              </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
