import { cars } from '@/lib/data'
import FadeUp from '@/components/FadeUp'

export default function CarRentals() {
  return (
    <section
      id="rentals"
      className="py-20 px-4"
      style={{
        backgroundColor: '#ffffff',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 lg:px-16">
        {/* Header */}
        <FadeUp className="text-center mb-14">
          <h2
            className="font-black italic uppercase text-black leading-none mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.8rem, 8vw, 72px)', letterSpacing: '3.6px' }}
          >
            Drift Car Rentals
          </h2>
          <p
            className="max-w-[700px] mx-auto font-medium"
            style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '24px', color: '#000000' }}
          >
            Choose a drift-ready car for track time or competition use. Maintained, prepped, and inspected before each booking. Availability is limited, so book in advance.
          </p>
        </FadeUp>

        {/* Cards — 3 columns desktop, 1 column mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cars.map((car, i) => (
            <FadeUp key={car.name} delay={i * 120}>
            <div
              className="relative overflow-hidden flex flex-col"
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid rgba(0,0,0,0.8)',
                borderRadius: '14px',
              }}
            >
              {/* Car image */}
              <div className="overflow-hidden" style={{ height: '220px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={car.image}
                  alt={car.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Car name */}
              <div className="px-6 pt-4">
                <h3
                  className="font-black uppercase leading-none whitespace-nowrap"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '36px',
                    letterSpacing: '0.5px',
                    color: '#000000',
                  }}
                >
                  {car.name}
                </h3>
              </div>

              {/* Specs */}
              <div className="px-6 pt-3 flex flex-col gap-1 flex-1">
                {car.specs.map((spec, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <img src="/icons/icon-check-green.svg" alt="" className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span
                      style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.7)', lineHeight: '22px' }}
                    >
                      {spec}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="px-6 pb-5 pt-4">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full"
                  style={{
                    backgroundColor: '#69fd45',
                    color: '#000000',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: '14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(105,253,69,0.5)',
                    height: '44px',
                  }}
                >
                  MAKE A RESERVATION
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
