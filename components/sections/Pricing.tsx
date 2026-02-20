import { pricing } from '@/lib/data'

export default function Pricing() {
  return (
    <section id="pricing" className="dot-grid py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title text-4xl sm:text-5xl text-black mb-3">
            Pricing
          </h2>
          <p className="text-gray-500 text-lg" style={{ fontFamily: 'var(--font-body)' }}>
            All-inclusive 3 hour sessions
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pricing.map((plan, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col"
            >
              <h3
                className="text-xl font-black italic uppercase text-black mb-2 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {plan.title}
              </h3>
              <p
                className="text-gray-500 text-sm mb-6 leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {plan.description}
              </p>

              {/* Price boxes */}
              <div className={`grid gap-4 mb-6 ${plan.group ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {/* Standard */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <p
                    className="text-xs uppercase tracking-wider text-gray-400 mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Standard
                  </p>
                  <p
                    className="text-3xl font-black text-black mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {plan.standard.price}
                  </p>
                  <p className="text-xs text-gray-400 mb-3" style={{ fontFamily: 'var(--font-body)' }}>
                    per person
                  </p>
                  <div className="space-y-1 text-xs text-gray-500" style={{ fontFamily: 'var(--font-body)' }}>
                    <div className="flex justify-between">
                      <span>Deposit</span>
                      <span className="font-semibold text-black">{plan.standard.deposit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Balance</span>
                      <span className="font-semibold text-black">{plan.standard.balance}</span>
                    </div>
                  </div>
                </div>

                {/* Group rate */}
                {plan.group && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 relative">
                    <span
                      className="absolute top-3 right-3 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide"
                    >
                      Discount
                    </span>
                    <p
                      className="text-xs uppercase tracking-wider text-gray-400 mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Group Rate
                    </p>
                    <p
                      className="text-3xl font-black text-black mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {plan.group.price}
                    </p>
                    <p className="text-xs text-gray-400 mb-3" style={{ fontFamily: 'var(--font-body)' }}>
                      {plan.group.label}
                    </p>
                    <div className="space-y-1 text-xs text-gray-500" style={{ fontFamily: 'var(--font-body)' }}>
                      <div className="flex justify-between">
                        <span>Deposit</span>
                        <span className="font-semibold text-black">{plan.group.deposit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Balance</span>
                        <span className="font-semibold text-black">{plan.group.balance}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* What's included */}
              <div className="mb-8 flex-1">
                <p
                  className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  What&apos;s Included
                </p>
                <ul className="checkmark-list space-y-2">
                  {plan.includes.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-600"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className="btn-cyan block text-center py-3 px-6 uppercase tracking-wider text-sm"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                BOOK NOW →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
