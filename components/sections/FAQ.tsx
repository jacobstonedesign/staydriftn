'use client'

import { useState } from 'react'
import Image from 'next/image'
import { faqs } from '@/lib/data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-white relative overflow-hidden py-20 px-4">
      {/* Top-left Figma corner graphic */}
      <div className="absolute top-0 left-0 pointer-events-none" style={{ width: 260, height: 120 }}>
        <Image
          src="/images/faq-corner-outer.png"
          unoptimized
          alt=""
          fill
          className="object-cover object-left-top"
        />
      </div>
      {/* Bottom-right Figma corner graphic (mirrored) */}
      <div className="absolute bottom-0 right-0 pointer-events-none" style={{ width: 260, height: 120, transform: 'rotate(180deg)' }}>
        <Image
          src="/images/faq-corner-outer.png"
          unoptimized
          alt=""
          fill
          className="object-cover object-left-top"
        />
      </div>
      {/* Bottom-right badge */}
      <div className="absolute bottom-5 right-5 pointer-events-none" style={{ width: 72, height: 72 }}>
        <Image
          src="/images/faq-corner-btn.png"
          unoptimized
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="font-black italic uppercase text-black leading-none mb-4 whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 5.5vw, 64px)', letterSpacing: '3.6px' }}
          >
            Frequently Asked Questions
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(0,0,0,0.6)' }}>
            Everything you need to know
          </p>
        </div>

        {/* Accordion */}
        <div className="rounded-xl overflow-hidden border border-black/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const isLast = index === faqs.length - 1
            return (
              <div
                key={index}
                style={{
                  borderBottom: isLast ? 'none' : '1px solid rgba(0,0,0,0.08)',
                  backgroundColor: isOpen ? 'rgba(0,217,255,0.04)' : '#ffffff',
                  transition: 'background-color 0.2s',
                }}
              >
                <button
                  className="w-full flex items-center justify-between py-5 px-6 text-left transition-colors"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="pr-6 font-medium"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: '#000000', lineHeight: '24px' }}
                  >
                    {faq.question}
                  </span>
                  {/* Cyan circle toggle icon */}
                  <div
                    style={{
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '50%',
                      width: 32,
                      height: 32,
                      backgroundColor: isOpen ? '#00d9ff' : 'rgba(0,217,255,0.12)',
                      border: '1.5px solid rgba(0,217,255,0.7)',
                      transition: 'background-color 0.2s',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <line x1="3" y1="7" x2="11" y2="7" stroke={isOpen ? '#000000' : '#00d9ff'} strokeWidth="2" strokeLinecap="round" />
                      {!isOpen && (
                        <line x1="7" y1="3" x2="7" y2="11" stroke="#00d9ff" strokeWidth="2" strokeLinecap="round" />
                      )}
                    </svg>
                  </div>
                </button>
                <div
                  className="accordion-content"
                  style={{ maxHeight: isOpen ? '400px' : '0px' }}
                >
                  <p
                    className="pb-5 px-6"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(0,0,0,0.65)', lineHeight: '24px' }}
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
