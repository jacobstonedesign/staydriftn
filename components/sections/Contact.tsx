'use client'

import React, { useState, FormEvent } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = "w-full rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-[#00d9ff] transition-all text-sm"
  const inputStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    border: '1px solid rgba(255,255,255,0.15)',
    height: '42px',
    backgroundColor: 'rgba(255,255,255,0.06)',
    color: '#ffffff',
  }

  return (
    <section id="contact" className="relative overflow-hidden py-20 px-4" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Subtle top stripe */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#00d9ff]" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="font-black italic uppercase text-white leading-none"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 6vw, 64px)', letterSpacing: '3.6px' }}
          >
            Contact Us
          </h2>
          <p className="mt-2" style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(255,255,255,0.5)' }}>
            Get in touch to book your session
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left — Form */}
          <div
            className="rounded-2xl p-7"
            style={{ border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <h3
              className="uppercase text-white mb-6 font-black"
              style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', letterSpacing: '1px' }}
            >
              SEND US A MESSAGE
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block mb-1.5"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '12px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.8px' }}
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  placeholder="Takumi Fujiwara"
                  className={inputClass}
                  style={{ ...inputStyle }}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-1.5"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '12px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.8px' }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tofuya@example.com"
                  className={inputClass}
                  style={{ ...inputStyle }}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block mb-1.5"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '12px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.8px' }}
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+81 90-1234-5678"
                  className={inputClass}
                  style={{ ...inputStyle }}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-1.5"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '12px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.8px' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your experience level, questions, or booking request..."
                  className={`${inputClass} resize-none py-3`}
                  style={{ ...inputStyle, height: 'auto' }}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity mt-2"
                style={{
                  backgroundColor: '#00d9ff',
                  color: '#000000',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: '14px',
                  borderRadius: '8px',
                  height: '44px',
                  letterSpacing: '0.5px',
                }}
              >
                {status === 'loading' ? 'Sending...' : 'SEND MESSAGE'}
              </button>

              {status === 'success' && (
                <p className="text-[#69fd45] text-sm text-center" style={{ fontFamily: 'var(--font-body)' }}>
                  Message sent! We&apos;ll be in touch soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center" style={{ fontFamily: 'var(--font-body)' }}>
                  Something went wrong. Please try again or reach out on Instagram.
                </p>
              )}
            </form>
          </div>

          {/* Right — Details + map */}
          <div className="flex flex-col gap-6">
            <div
              className="rounded-2xl p-7"
              style={{ border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.03)' }}
            >
              <h3
                className="uppercase text-white mb-5 font-black"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', letterSpacing: '1px' }}
              >
                CONTACT DETAILS
              </h3>

              <div className="space-y-5">
                {/* Instagram */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-[42px] h-[42px] flex items-center justify-center flex-shrink-0 rounded-xl"
                    style={{ backgroundColor: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)' }}
                  >
                    <img src="/icons/icon-instagram.svg" alt="Instagram" width={20} height={20} />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px', color: '#ffffff' }}>
                      Instagram
                    </p>
                    <a
                      href="https://instagram.com/staydriftn_rentals"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#00d9ff] transition-colors"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}
                    >
                      @staydriftn_rentals
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-[42px] h-[42px] flex items-center justify-center flex-shrink-0 rounded-xl"
                    style={{ backgroundColor: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)' }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00d9ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px', color: '#ffffff' }}>
                      Location
                    </p>
                    <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '20px' }}>
                      Motor Sports Multifield Okinawa<br />
                      152-8 Kurashiki, Okinawa, 904-2145
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps embed */}
            <div
              className="overflow-hidden flex-1"
              style={{ borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)', minHeight: '280px' }}
            >
              <iframe
                src="https://maps.google.com/maps?q=Motor+Sports+Multifield+Okinawa,+152-8+Kurashiki,+Okinawa+904-2145,+Japan&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '280px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Motor Sports Multifield Okinawa"
              />
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Motor+Sports+Multifield+Okinawa,+152-8+Kurashiki,+Okinawa+904-2145"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#00d9ff] font-semibold hover:opacity-80 transition-opacity"
              style={{ fontFamily: 'var(--font-body)', fontSize: '14px' }}
            >
              Get directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
