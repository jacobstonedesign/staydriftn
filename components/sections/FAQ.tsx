'use client'

import { useState } from 'react'
import { faqs } from '@/lib/data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="dot-grid py-20 px-4 relative overflow-hidden">
      {/* Cyan diagonal decorations */}
      <div
        className="absolute -top-4 -left-4 w-32 h-32 opacity-10"
        style={{
          background: 'repeating-linear-gradient(45deg, #00E5FF 0, #00E5FF 2px, transparent 0, transparent 14px)',
        }}
      />
      <div
        className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10"
        style={{
          background: 'repeating-linear-gradient(45deg, #00E5FF 0, #00E5FF 2px, transparent 0, transparent 14px)',
        }}
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title text-4xl sm:text-5xl text-black mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-lg" style={{ fontFamily: 'var(--font-body)' }}>
            Everything you need to know
          </p>
        </div>

        {/* Accordion */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index}>
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="font-semibold text-black text-base pr-4"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {faq.question}
                  </span>
                  <span
                    className="flex-shrink-0 text-[#00E5FF] transition-transform duration-300"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                <div
                  className="accordion-content"
                  style={{ maxHeight: isOpen ? '400px' : '0px' }}
                >
                  <p
                    className="px-6 pb-5 text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
