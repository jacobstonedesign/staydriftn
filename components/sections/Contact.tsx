'use client'

import { useState, FormEvent } from 'react'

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

  return (
    <section id="contact" className="bg-black text-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left — Form */}
          <div>
            <h3
              className="text-xl font-black italic uppercase text-[#00E5FF] mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-xs uppercase tracking-wider text-gray-400 mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  placeholder="Takumi Fujiwara"
                  className="w-full bg-zinc-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00E5FF] transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-wider text-gray-400 mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tofuya@example.com"
                  className="w-full bg-zinc-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00E5FF] transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs uppercase tracking-wider text-gray-400 mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+81 90-1234-5678"
                  className="w-full bg-zinc-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00E5FF] transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-wider text-gray-400 mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your experience level, questions, or booking request..."
                  className="w-full bg-zinc-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00E5FF] transition-colors text-sm resize-none"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-cyan w-full py-4 text-sm uppercase tracking-wider disabled:opacity-60"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {status === 'loading' ? 'Sending...' : 'SEND MESSAGE'}
              </button>

              {/* Status messages */}
              {status === 'success' && (
                <p className="text-[#39FF14] text-sm text-center" style={{ fontFamily: 'var(--font-body)' }}>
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

          {/* Right — Contact details + map */}
          <div>
            <h3
              className="text-xl font-black italic uppercase text-[#00E5FF] mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Contact Details
            </h3>

            <div className="space-y-5 mb-8">
              {/* Instagram */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 border border-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="#00E5FF" stroke="none" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5" style={{ fontFamily: 'var(--font-heading)' }}>Instagram</p>
                  <a
                    href="https://instagram.com/staydriftn_rentals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#00E5FF] transition-colors text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    @staydriftn_rentals
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-zinc-900 border border-gray-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5" style={{ fontFamily: 'var(--font-heading)' }}>Location</p>
                  <p className="text-white text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                    Motor Sports Multifield Okinawa<br />
                    152-8 Kurashiki, Okinawa, 904-2145
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-gray-700 mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.3!2d127.77!3d26.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34e5013c88a5b0c3%3A0x1234567890abcdef!2sMotor%20Sports%20Multifield%20Okinawa!5e0!3m2!1sen!2sjp!4v1700000000000!5m2!1sen!2sjp"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Motor Sports Multifield Okinawa"
              />
            </div>

            <a
              href="https://maps.google.com/?q=Motor+Sports+Multifield+Okinawa+152-8+Kurashiki+Okinawa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF] text-sm font-semibold hover:underline"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Get directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
