import React, { useState } from 'react'
import { ArrowUpRight, Award, Crown, X } from 'lucide-react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ["Projects", "Studio", "Offerings", "Inquire"]

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white font-inter select-none">
      
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4" 
          type="video/mp4" 
        />
      </video>

      {/* Dark tint overlay for visual contrast */}
      <div className="absolute inset-0 bg-black/45 z-10"></div>

      {/* Main Container */}
      <div className="relative z-20 flex flex-col h-full justify-between">
        
        {/* Navbar */}
        <nav className="flex justify-between items-center w-full px-6 sm:px-10 lg:px-16 py-5 lg:py-7">
          {/* Logo */}
          <div className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider select-none">
            VANGUARD
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-inter text-sm text-white/80 tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              href="#inquire"
              className="group inline-flex items-center gap-2 border border-white/30 hover:border-white/60 px-6 py-3 text-xs tracking-widest uppercase hover:bg-white/10 transition-all duration-300"
            >
              GET IN TOUCH
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex flex-col items-end space-y-1.5 md:hidden focus:outline-none focus:ring-0 group cursor-pointer"
            aria-label="Open Menu"
          >
            <div className="w-6 h-0.5 bg-white transition-all duration-300"></div>
            <div className="w-6 h-0.5 bg-white transition-all duration-300"></div>
            <div className="w-4 h-0.5 bg-white transition-all duration-300 group-hover:w-6"></div>
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 flex flex-col justify-between ${
            menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
        >
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center w-full px-6 py-5">
            <div className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider">
              VANGUARD
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-white hover:text-white/75 transition-colors focus:outline-none cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          {/* Mobile Menu Links */}
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 sm:space-y-10">
            {navLinks.map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: menuOpen ? `${i * 80 + 100}ms` : '0ms'
                }}
                className={`font-podium text-4xl sm:text-5xl text-white uppercase tracking-widest transition-all duration-500 transform ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                {link}
              </a>
            ))}

            <a
              href="#inquire"
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${4 * 80 + 100}ms` : '0ms'
              }}
              className={`group inline-flex items-center gap-2 border border-white/30 hover:border-white/60 px-8 py-4 text-xs tracking-widest uppercase hover:bg-white/10 transition-all duration-500 transform ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              GET IN TOUCH
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Footer Space */}
          <div className="h-20"></div>
        </div>

        {/* Hero Content Area */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 max-w-5xl w-full mx-auto">
          
          {/* 1. Tagline */}
          <div className="animate-fade-up mb-6 lg:mb-8 flex items-center gap-2">
            <Crown className="w-4 h-4 text-white/70" />
            <span className="font-inter text-white/70 text-xs sm:text-sm tracking-[0.3em] uppercase">
              World-Class Digital Collective
            </span>
          </div>

          {/* 2. Main Heading */}
          <h1 className="font-podium text-white uppercase leading-podium tracking-tight text-[clamp(2.8rem,8vw,7rem)] animate-fade-up-delay-1 flex flex-col">
            <span>Design.</span>
            <span>Disrupt.</span>
            <span>Conquer.</span>
          </h1>

          {/* 3. Subtext */}
          <p className="animate-fade-up-delay-2 mt-6 lg:mt-8 text-white/70 text-sm sm:text-base font-inter leading-relaxed max-w-md">
            We build fierce brand identities<br />
            that don't just turn heads -- <strong className="font-bold text-white">they lead.</strong>
          </p>

          {/* 4. CTA Row */}
          <div className="animate-fade-up-delay-3 mt-8 lg:mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <button className="group flex items-center gap-2 bg-black hover:bg-neutral-900 text-white px-5 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase border border-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer">
              SEE OUR WORK
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            
            <div className="hidden sm:flex items-center gap-3">
              <Award className="w-8 h-8 text-white/50" />
              <div className="text-white/60 text-xs tracking-wider uppercase font-inter leading-tight">
                <div>Top-Rated</div>
                <div className="font-bold text-white/80">Brand Studio</div>
              </div>
            </div>
          </div>

          {/* 5. Stats Row */}
          <div className="animate-fade-up-delay-4 mt-8 sm:mt-10 lg:mt-14 flex flex-wrap gap-6 sm:gap-12 lg:gap-16">
            <div className="flex flex-col">
              <span className="font-inter text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">250+</span>
              <span className="text-white/50 text-[9px] sm:text-xs tracking-widest uppercase mt-1">Brands Transformed</span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-inter text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">95%</span>
              <span className="text-white/50 text-[9px] sm:text-xs tracking-widest uppercase mt-1">Client Retention</span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-inter text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">10+</span>
              <span className="text-white/50 text-[9px] sm:text-xs tracking-widest uppercase mt-1">Years in the Game</span>
            </div>
          </div>

        </div>

        {/* Bottom Padding Area */}
        <div className="h-6 sm:h-12 lg:h-16"></div>
      </div>
    </div>
  )
}

export default App
