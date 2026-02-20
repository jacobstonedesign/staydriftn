'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full bg-black border-b-2 border-[#00E5FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Left nav */}
          <div className="hidden lg:flex items-center gap-6 flex-1">
            <a href="#experiences" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Experiences
            </a>
            <a href="#pricing" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Pricing
            </a>
            <a href="#schedule" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Schedule
            </a>
            <a href="#rentals" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Rentals
            </a>
          </div>

          {/* Center logo */}
          <div className="flex-shrink-0 mx-4">
            <div
              className="border-2 border-white px-4 py-1.5 relative overflow-hidden"
              style={{ clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
                  backgroundSize: '6px 6px',
                }}
              />
              <span
                className="relative text-white font-black uppercase tracking-widest text-sm whitespace-nowrap"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                STAYDRIFTN
              </span>
            </div>
          </div>

          {/* Right nav */}
          <div className="hidden lg:flex items-center gap-6 flex-1 justify-end">
            <a href="#tuition" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Tuition
            </a>
            <a href="#faq" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              FAQ
            </a>
            <a href="#contact" className="text-white text-sm font-semibold uppercase tracking-wider hover:text-[#00E5FF] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)' }}>
              Contact
            </a>
            <a
              href="https://instagram.com/staydriftn_rentals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#00E5FF] transition-colors"
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#contact" className="btn-outline px-4 py-1.5 text-sm whitespace-nowrap">
              BOOK NOW
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2 ml-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-black border-t border-gray-800 px-6 py-6 flex flex-col gap-4">
          {[
            ['#experiences', 'Experiences'],
            ['#pricing', 'Pricing'],
            ['#schedule', 'Schedule'],
            ['#rentals', 'Rentals'],
            ['#tuition', 'Tuition'],
            ['#faq', 'FAQ'],
            ['#contact', 'Contact'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="text-white text-lg font-bold uppercase tracking-wider hover:text-[#00E5FF] transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-cyan px-6 py-2 text-center text-sm mt-2"
          >
            BOOK NOW
          </a>
        </div>
      )}
    </nav>
  )
}
