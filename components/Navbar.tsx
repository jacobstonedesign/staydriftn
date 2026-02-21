'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full bg-[rgba(10,10,10,0.95)] border-b-[3px] border-[#00d9ff]" style={{ overflow: 'visible' }}>
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16" style={{ overflow: 'visible' }}>
        <div className="flex items-center justify-between h-[80px]" style={{ overflow: 'visible' }}>

          {/* Left nav */}
          <div className="hidden lg:flex items-center gap-6 flex-1">
            <a href="#experiences" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Experiences
            </a>
            <a href="#pricing" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Pricing
            </a>
            <a href="#schedule" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Schedule
            </a>
            <a href="#rentals" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Rentals
            </a>
          </div>

          {/* Center logo — overlaps navbar into hero */}
          <div
            className="absolute left-1/2 -translate-x-1/2 flex-shrink-0 z-[60]"
            style={{ top: 0, overflow: 'visible' }}
          >
            <a href="#">
              <Image
                src="/images/navbar-logo.png"
                alt="STAYDRIFTN RENTALS"
                width={180}
                height={145}
                className="object-contain"
                priority
                style={{ display: 'block' }}
              />
            </a>
          </div>

          {/* Right nav */}
          <div className="hidden lg:flex items-center gap-5 flex-1 justify-end">
            <a href="#tuition" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Tuition
            </a>
            <a href="#faq" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              FAQ
            </a>
            <a href="#contact" className="text-white text-sm font-medium uppercase tracking-[0.35px] hover:text-[#00d9ff] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Contact
            </a>
            <a
              href="https://instagram.com/staydriftn_rentals"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <img src="/icons/icon-instagram.svg" alt="Instagram" width={22} height={22} />
            </a>
            <a
              href="#contact"
              className="btn-white whitespace-nowrap"
              style={{ paddingLeft: '20px', paddingRight: '20px', height: '36px', fontSize: '13px', fontWeight: 700 }}
            >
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
        <div className="lg:hidden bg-[#0a0a0a] px-8 py-8 flex flex-col">
          {/* Cyan accent bar */}
          <div className="mb-6 w-10 h-[3px] bg-[#00d9ff]" />

          {/* Nav links */}
          <div className="flex flex-col">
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
                className="group flex items-center gap-3 py-3 border-b border-white/5 hover:text-[#00d9ff] transition-colors"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontStyle: 'italic', fontSize: '30px', letterSpacing: '1px', textTransform: 'uppercase', color: '#ffffff' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d9ff] flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                {label}
              </a>
            ))}
          </div>

          {/* Bottom actions */}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-cyan-glow flex items-center justify-center w-full"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', height: '52px' }}
            >
              BOOK NOW
              <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4 ml-2" />
            </a>
            <a
              href="https://instagram.com/staydriftn_rentals"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 text-white/50 hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500 }}
            >
              <img src="/icons/icon-instagram.svg" alt="" width={16} height={16} />
              @staydriftn_rentals
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
