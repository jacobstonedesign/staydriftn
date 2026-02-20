import Image from 'next/image'
import { cars } from '@/lib/data'

export default function CarRentals() {
  return (
    <section id="rentals" className="dot-grid py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title text-4xl sm:text-5xl text-black mb-3">
            Drift Car Rentals
          </h2>
          <p
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Already have your licence? Rent one of our drift-prepped machines and take to the track on your own terms.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div
              key={car.name}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Car image */}
              <div className="relative aspect-video bg-gray-200">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card content */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="text-xl font-black italic uppercase text-black mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {car.name}
                </h3>

                {/* Specs */}
                <ul className="space-y-2 flex-1 mb-6">
                  {car.specs.map((spec, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-600"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <span className="text-gray-400 mt-0.5 flex-shrink-0">✓</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className="btn-green block text-center py-3 px-6 uppercase tracking-wider text-sm"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  MAKE A RESERVATION →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
