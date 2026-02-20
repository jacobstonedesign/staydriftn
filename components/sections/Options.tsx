import { options } from '@/lib/data'

function LightningIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#00E5FF">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

function SchoolIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#3b82f6">
      <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
    </svg>
  )
}

export default function Options() {
  return (
    <section id="experiences" className="dot-grid py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="section-title text-4xl sm:text-5xl text-black mb-3"
          >
            Options for All Skill Levels
          </h2>
          <p className="text-gray-500 text-lg" style={{ fontFamily: 'var(--font-body)' }}>
            Choose the session that works for you
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {options.map((option) => {
            const isDark = option.dark

            return (
              <div
                key={option.id}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  isDark
                    ? 'bg-[#0f172a] text-white'
                    : 'bg-white border border-gray-200 text-black'
                }`}
              >
                {/* Recommended badge */}
                {option.recommended && (
                  <span className="absolute top-4 right-4 bg-[#00E5FF] text-black text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                    Recommended
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                    isDark ? 'bg-[#00E5FF]/10' : 'bg-blue-50'
                  }`}
                >
                  {option.icon === 'lightning' ? <LightningIcon /> : <SchoolIcon />}
                </div>

                {/* Title */}
                <h3
                  className={`text-xl font-black italic uppercase mb-2 ${isDark ? 'text-white' : 'text-black'}`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {option.title}
                </h3>

                {/* From price */}
                <p
                  className="text-[#00E5FF] text-2xl font-black mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  FROM {option.from}
                </p>

                {/* Description */}
                <p
                  className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {option.description}
                </p>

                {/* Features */}
                <ul className="checkmark-list space-y-2 flex-1 mb-8">
                  {option.features.map((f, i) => (
                    <li
                      key={i}
                      className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`block text-center py-3 px-6 uppercase tracking-wider text-sm ${
                    isDark ? 'btn-outline' : 'btn-cyan'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  BOOK NOW →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
