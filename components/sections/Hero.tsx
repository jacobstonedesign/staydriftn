import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center" style={{ height: 'calc(100vh - 80px)' }}>
      {/* Background — looping video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-poster.png"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(30.95deg, rgba(0,217,255,0.08) 0%, rgba(0,0,0,0) 50%, rgba(255,105,180,0.08) 100%)' }}
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.3) 50%, #0a0a0a 100%)' }}
      />

      {/* Top-left racing stripe */}
      <div className="absolute top-0 left-0 pointer-events-none" style={{ zIndex: 5 }}>
        <img src="/images/hero-corner-tl.svg" alt="" style={{ display: 'block' }} />
      </div>

      {/* Bottom-right racing stripe */}
      <div className="absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 5 }}>
        <img src="/images/hero-corner-br.svg" alt="" style={{ display: 'block' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full">
        <h1
          className="font-black italic uppercase text-white leading-none mb-6"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(3.5rem, 11vw, 148px)',
            letterSpacing: 'clamp(1px, 0.5vw, 7.44px)',
            textShadow: '0px 4px 0px black',
          }}
        >
          <span className="hero-word" style={{ animationDelay: '0.1s' }}>DRIFT</span>{' '}
          <span className="hero-word" style={{ animationDelay: '0.25s' }}>SCHOOL</span>
          <br />
          <span className="hero-word" style={{ animationDelay: '0.4s' }}>AND</span>{' '}
          <span className="hero-word" style={{ animationDelay: '0.55s' }}>EXPERIENCES</span>
        </h1>

        {/* Location row */}
        <div className="hero-fade flex items-center justify-center gap-2 mb-10" style={{ animationDelay: '0.75s' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(1px 2px 0px black)', flexShrink: 0 }}>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span
            className="text-white uppercase font-bold whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', letterSpacing: '5.82px', textShadow: '1px 2px 0px black' }}
          >
            OKINAWA, JAPAN
          </span>
        </div>

        <a
          href="#experiences"
          className="hero-fade btn-cyan-glow inline-flex"
          style={{ fontFamily: 'var(--font-body)', height: '56px', width: '260px', animationDelay: '0.9s' }}
        >
          SEE OPTIONS
          <img src="/icons/icon-arrow.svg" alt="" className="w-4 h-4 ml-2" />
        </a>
      </div>

      {/* SD sticker — bottom right */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{ right: '20px', bottom: '90px', zIndex: 6 }}
      >
        <div style={{ transform: 'rotate(3.34deg)' }}>
          <Image
            src="/images/hero-sticker.png"
            alt="StayDriftn"
            width={140}
            height={141}
            className="object-contain"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1" style={{ zIndex: 6 }}>
        <span className="text-white/60 uppercase tracking-[3px]" style={{ fontFamily: 'var(--font-body)', fontSize: '10px' }}>SCROLL</span>
        <div className="text-white/70 animate-bounce">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M7 10l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  )
}
