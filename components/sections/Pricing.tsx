import { pricing } from '@/lib/data'
import FadeUp from '@/components/FadeUp'

export default function Pricing() {
  return (
    <section
      id="pricing"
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
            Pricing
          </h2>
          <p className="text-black text-base" style={{ fontFamily: 'var(--font-body)' }}>
            All-inclusive 3 hour sessions
          </p>
        </FadeUp>

        {/* Cards */}
        <div className="flex justify-center gap-8 flex-wrap">
          {pricing.map((plan, index) => (
            <FadeUp key={index} delay={index * 150}>
            <div
              className="flex flex-col overflow-hidden"
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid rgba(0,0,0,0.8)',
                borderRadius: '14px',
                width: '620px',
                minWidth: '300px',
                flex: '1 1 300px',
                maxWidth: '660px',
              }}
            >
              {/* Card title */}
              <div className="px-6 pt-7 pb-3">
                <h3
                  className="font-black uppercase leading-tight"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.8rem, 5vw, 44px)',
                    letterSpacing: '0.5px',
                    lineHeight: '1.1',
                    color: '#000000',
                  }}
                >
                  {plan.title}
                </h3>
                <p
                  className="mt-2"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '15px',
                    lineHeight: '24px',
                    color: 'rgba(0,0,0,0.65)',
                  }}
                >
                  {plan.description}
                </p>
              </div>

              {/* Price boxes */}
              <div className="px-6 flex flex-col sm:flex-row gap-3 mb-5">
                {/* Standard */}
                <div
                  className="flex flex-col gap-4 p-5 rounded-[10px]"
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid rgba(0,0,0,0.1)',
                    flex: '1',
                  }}
                >
                  <div className="flex flex-col gap-1">
                    {plan.group && (
                      <p
                        className="font-bold tracking-[1px]"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(0,0,0,0.6)', textTransform: 'uppercase' }}
                      >
                        STANDARD
                      </p>
                    )}
                    <p
                      className="font-black leading-none"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 8vw, 42px)', letterSpacing: '0.5px', color: '#000000' }}
                    >
                      {plan.standard.price}
                    </p>
                    <p
                      className="font-semibold"
                      style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)' }}
                    >
                      per person
                    </p>
                  </div>
                  <hr className="border-gray-200" />
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)', fontWeight: 500 }}>Deposit</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 800, color: '#000000', letterSpacing: '0.5px' }}>{plan.standard.deposit}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)', fontWeight: 500 }}>Balance</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 800, color: '#000000', letterSpacing: '0.5px' }}>{plan.standard.balance}</span>
                    </div>
                  </div>
                </div>

                {/* Group rate */}
                {plan.group && (
                  <div
                    className="relative flex flex-col gap-4 p-5 rounded-[10px]"
                    style={{
                      backgroundColor: 'rgba(0,217,255,0.08)',
                      border: '1px solid rgba(0,217,255,0.25)',
                      flex: '1',
                    }}
                  >
                    {/* Discount badge */}
                    <span
                      className="absolute -top-3 right-4 text-white text-xs font-bold px-3 py-1 rounded-[5px]"
                      style={{
                        backgroundColor: '#000000',
                        fontFamily: 'var(--font-body)',
                        boxShadow: '0px 4px 8px rgba(0,0,0,0.2)',
                      }}
                    >
                      DISCOUNT
                    </span>
                    <div className="flex flex-col gap-1">
                      <p
                        className="font-bold tracking-[1px]"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(0,0,0,0.6)', textTransform: 'uppercase' }}
                      >
                        GROUP RATE
                      </p>
                      <p
                        className="font-black leading-none"
                        style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 8vw, 42px)', letterSpacing: '0.5px', color: '#000000' }}
                      >
                        {plan.group.price}
                      </p>
                      <p
                        className="font-semibold"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)' }}
                      >
                        {plan.group.label}
                      </p>
                    </div>
                    <hr style={{ borderColor: 'rgba(0,217,255,0.3)' }} />
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center">
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)', fontWeight: 500 }}>Deposit</span>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 800, color: '#000000', letterSpacing: '0.5px' }}>{plan.group.deposit}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.6)', fontWeight: 500 }}>Balance</span>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 800, color: '#000000', letterSpacing: '0.5px' }}>{plan.group.balance}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* What's included */}
              <div className="px-6 mb-5 flex-1">
                <p
                  className="font-extrabold mb-3"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(0,0,0,0.7)', textTransform: 'uppercase', letterSpacing: '1px' }}
                >
                  WHAT&apos;S INCLUDED
                </p>
                <ul className="flex flex-col gap-1">
                  {plan.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <img src="/icons/icon-check.svg" alt="" className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span
                        style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.7)', lineHeight: '22px' }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full"
                  style={{
                    backgroundColor: '#00d9ff',
                    color: '#000000',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: '15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0,217,255,0.5)',
                    height: '44px',
                  }}
                >
                  BOOK NOW
                  <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4" />
                </a>
              </div>
            </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
