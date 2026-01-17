'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-brand-navy">
      {/* Full-bleed Background Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/zach-portrait.jpg"
          alt="Zach Totaro"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
      </div>

      {/* Top Left - Small thin text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-6 left-6 md:top-10 md:left-10 z-20"
      >
        <p className="text-brand-gray font-light text-xs tracking-[0.2em] uppercase">
          Zach <span className="text-brand-sage">Totaro</span>
        </p>
      </motion.div>

      {/* Top Right - Navigation */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute top-6 right-6 md:top-10 md:right-10 z-20 flex gap-6 md:gap-10"
      >
        <a href="#" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
          Portfolio
        </a>
        <a href="#" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
          About
        </a>
        <a href="#" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
          Contact
        </a>
      </motion.nav>

      {/* Left Side - Date/Info */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute top-1/4 left-6 md:left-10 z-20"
      >
        <p className="text-brand-gray font-bold text-2xl md:text-3xl">2026</p>
        <p className="text-brand-gray/60 font-light text-xs tracking-[0.1em] mt-1">
          January — Wednesday
        </p>
        <div className="mt-4 pt-4 border-t border-brand-gray/20">
          <p className="text-brand-gray/40 font-light text-[10px] tracking-[0.15em] uppercase">
            Portrait Photography
          </p>
          <p className="text-brand-gray/40 font-light text-[10px] tracking-[0.15em] uppercase">
            Los Angeles, CA
          </p>
        </div>
      </motion.div>

      {/* Right Side - Accent Box with Description */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute top-1/3 right-6 md:right-10 z-20 max-w-[200px] md:max-w-[240px]"
      >
        <div className="bg-brand-sage text-brand-navy px-4 py-2 mb-4 inline-block">
          <span className="font-bold text-xl">01</span>
        </div>
        <p className="text-brand-gray/80 font-light text-xs md:text-sm leading-relaxed">
          Capturing authentic moments and crafting visual stories that resonate with emotion.
        </p>
      </motion.div>

      {/* Large Name - Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-0 left-0 right-0 z-20 pl-[8vw] md:pl-[12vw] pr-4 pb-16 md:pb-20"
      >
        <p 
          className="font-light text-[8vw] md:text-[6vw] lg:text-[5vw] leading-[1] tracking-[0.15em] text-brand-gray uppercase"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          ZACH
        </p>
        <h1 
          className="font-bold text-[14vw] md:text-[11vw] lg:text-[9vw] leading-[0.85] tracking-[-0.03em] text-brand-gray uppercase"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          TOTARO
        </h1>
      </motion.div>

      {/* Bottom Left - Small Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-6 left-6 md:bottom-8 md:left-10 z-30 flex gap-4 md:gap-6"
      >
        <a href="#" className="text-brand-gray/50 hover:text-brand-gray font-light text-[10px] tracking-[0.1em] uppercase transition-colors">
          Instagram
        </a>
        <a href="#" className="text-brand-gray/50 hover:text-brand-gray font-light text-[10px] tracking-[0.1em] uppercase transition-colors">
          Email
        </a>
      </motion.div>

      {/* Bottom Right - Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-6 right-6 md:bottom-8 md:right-10 z-30"
      >
        <p className="text-brand-gray/40 font-light text-[10px] tracking-[0.1em] uppercase">
          © 2026 All Rights Reserved
        </p>
      </motion.div>

      {/* Vertical Text - Right Side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 hidden lg:block"
      >
        <p 
          className="text-brand-gray/30 font-light text-[10px] tracking-[0.3em] uppercase"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Photography & Visual Art
        </p>
      </motion.div>
      </section>

      {/* Recent Work Section */}
      <section className="relative min-h-screen w-full bg-brand-gray py-20 md:py-32">
        {/* Section Title - Top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-10 lg:px-20 mb-16 md:mb-24"
        >
          <p className="text-brand-navy/50 font-light text-xs tracking-[0.2em] uppercase mb-2">
            Portfolio
          </p>
          <h2 
            className="font-bold text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[0.9] tracking-[-0.02em] text-brand-navy uppercase"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Recent Work
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="px-6 md:px-10 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-2 lg:order-1"
            >
              {/* Year Tag */}
              <div className="flex items-center gap-4 mb-6">
                <p className="text-brand-navy/40 font-light text-xs tracking-[0.15em] uppercase">
                  (2025)
                </p>
                <div className="h-px bg-brand-navy/20 flex-1 max-w-[100px]"></div>
              </div>

              {/* Large Title */}
              <h3 
                className="font-bold text-[12vw] md:text-[8vw] lg:text-[6vw] leading-[0.85] tracking-[-0.03em] text-brand-navy mb-4"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Liv.
              </h3>

              {/* Subtitle */}
              <p className="text-brand-navy/60 font-light text-sm md:text-base italic mb-6">
                an experimental shoot
              </p>

              {/* Description */}
              <p className="text-brand-navy/70 font-light text-sm md:text-base leading-relaxed max-w-md">
                A portrait session exploring light, shadow, and authentic emotion. 
                Each frame captures a unique moment of vulnerability and strength.
              </p>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="order-1 lg:order-2 relative"
            >
              {/* Project Number */}
              <div className="absolute -top-4 -right-2 md:top-0 md:-right-4 z-10">
                <p className="text-brand-navy font-bold text-6xl md:text-8xl opacity-10">
                  001
                </p>
              </div>

              {/* Image Container - Links to Gallery */}
              <Link 
                href="/gallery/liv"
                className="block relative aspect-[3/4] w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto overflow-hidden cursor-pointer group"
              >
                <Image
                  src="/images/Gallery 1 (Liv)/DSCF4810.jpg"
                  alt="Liv - Portrait Session"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* View Project Overlay - Bottom of Photo */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium text-sm tracking-[0.1em] uppercase">
                      View Project
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </Link>

              {/* Vertical Text */}
              <div className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2">
                <p 
                  className="text-brand-navy/20 font-light text-[10px] tracking-[0.3em] uppercase"
                  style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                >
                  Portrait Series
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-8 left-6 md:left-10 lg:left-20"
        >
          <p className="text-brand-navy/30 font-light text-[10px] tracking-[0.15em] uppercase">
            Scroll for more
          </p>
        </motion.div>
      </section>
    </main>
  )
}
