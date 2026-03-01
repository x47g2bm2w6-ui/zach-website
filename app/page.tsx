'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  
  // Transform scroll progress to opacity for the white overlay
  // Starts fading in at 50% scroll, fully white at 100%
  const whiteOverlayOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1])
  // Transform scroll progress to fade out hero content
  // Stays fully visible until 40% scroll, then fades out by 85%
  const heroContentOpacity = useTransform(scrollYProgress, [0.4, 0.85], [1, 0])

  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-brand-navy">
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

        {/* White overlay that fades in on scroll */}
        <motion.div 
          className="absolute inset-0 bg-brand-gray z-10 pointer-events-none"
          style={{ opacity: whiteOverlayOpacity }}
        />

        {/* Hero content wrapper that fades out on scroll */}
        <motion.div style={{ opacity: heroContentOpacity }} className="contents">

        {/* Top Left - Small thin text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-4 left-4 md:top-10 md:left-10 z-20"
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
          className="absolute top-12 right-4 md:top-10 md:right-10 z-20 flex gap-4 md:gap-10"
        >
          <Link href="/gallery" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
            Portfolio
          </Link>
          <a href="#about" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
            About
          </a>
          <a href="#contact" className="text-brand-gray/70 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
            Contact
          </a>
        </motion.nav>

        {/* Left Side - Date/Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute top-[12%] md:top-1/4 left-4 md:left-10 z-20"
        >
          <p className="text-brand-gray font-bold text-2xl md:text-3xl">2026</p>
          <div className="mt-4 pt-4 border-t border-brand-gray/20">
            <p className="text-brand-gray/40 font-light text-xs md:text-sm tracking-[0.15em] uppercase">
              People Photographer
            </p>
            <p className="text-brand-gray/40 font-light text-xs md:text-sm tracking-[0.15em] uppercase">
              Bentonville, AR
            </p>
          </div>
        </motion.div>

        {/* Right Side - CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-[62%] md:top-1/3 right-4 md:right-[12%] lg:right-[14%] z-20 max-w-[180px] md:max-w-[280px]"
        >
          <h2 
            className="text-brand-gray font-bold text-lg md:text-2xl lg:text-3xl leading-tight mb-4 md:mb-5"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Let's get you camera ready
          </h2>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 md:gap-3 bg-brand-sage text-brand-navy px-4 md:px-6 py-2 md:py-3 hover:bg-brand-gray transition-colors group"
          >
            <span className="font-medium text-xs md:text-sm tracking-[0.1em] uppercase">
              Book Now
            </span>
            <ArrowUpRight size={16} className="md:w-[18px] md:h-[18px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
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
          <a href="https://www.instagram.com/iamzacht/" target="_blank" rel="noopener noreferrer" className="text-brand-gray/50 hover:text-brand-gray font-light text-[10px] tracking-[0.1em] uppercase transition-colors">
            Instagram
          </a>
          <a href="mailto:totarozach@gmail.com" className="text-brand-gray/50 hover:text-brand-gray font-light text-[10px] tracking-[0.1em] uppercase transition-colors">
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

        {/* Scroll Down Indicator - Hidden on mobile */}
        <motion.a
          href="#portfolio"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 hidden md:flex flex-col items-center gap-2 cursor-pointer group"
        >
          <span className="text-brand-gray/50 group-hover:text-brand-gray font-light text-[10px] tracking-[0.2em] uppercase transition-colors">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="text-brand-gray/50 group-hover:text-brand-gray transition-colors"
            >
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          </motion.div>
        </motion.a>

        </motion.div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="relative w-full bg-brand-gray py-20 md:py-32">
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

        {/* Project 1 - Liv */}
        <div className="px-6 md:px-10 lg:px-20 mb-24 md:mb-32">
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
                  (2026)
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

        {/* Project 2 - Studio (Joel) */}
        <div className="px-6 md:px-10 lg:px-20 mb-24 md:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Image (reversed order) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Project Number */}
              <div className="absolute -top-4 -left-2 md:top-0 md:-left-4 z-10">
                <p className="text-brand-navy font-bold text-6xl md:text-8xl opacity-10">
                  002
                </p>
              </div>

              {/* Image Container */}
              <Link 
                href="/gallery/studio"
                className="block relative aspect-[3/4] w-full max-w-lg mx-auto lg:mx-0 overflow-hidden cursor-pointer group"
              >
                <Image
                  src="/images/DSCF4973.jpg"
                  alt="Studio - Portrait Session"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* View Project Overlay */}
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
              <div className="hidden lg:block absolute -left-8 top-1/2 -translate-y-1/2">
                <p 
                  className="text-brand-navy/20 font-light text-[10px] tracking-[0.3em] uppercase"
                  style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}
                >
                  Studio Session
                </p>
              </div>
            </motion.div>

            {/* Right Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Year Tag */}
              <div className="flex items-center gap-4 mb-6">
                <p className="text-brand-navy/40 font-light text-xs tracking-[0.15em] uppercase">
                  (2026)
                </p>
                <div className="h-px bg-brand-navy/20 flex-1 max-w-[100px]"></div>
              </div>

              {/* Large Title */}
              <h3 
                className="font-bold text-[12vw] md:text-[8vw] lg:text-[6vw] leading-[0.85] tracking-[-0.03em] text-brand-navy mb-4"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Studio.
              </h3>

              {/* Subtitle */}
              <p className="text-brand-navy/60 font-light text-sm md:text-base italic mb-6">
                controlled lighting, raw emotion
              </p>

              {/* Description */}
              <p className="text-brand-navy/70 font-light text-sm md:text-base leading-relaxed max-w-md">
                A controlled environment where lighting meets intention. 
                Studio portraits that capture personality and presence with precision.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Project 3 - Dylan */}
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
                Headshots.
              </h3>

              {/* Subtitle */}
              <p className="text-brand-navy/60 font-light text-sm md:text-base italic mb-6">
                corporate work
              </p>

              {/* Description */}
              <p className="text-brand-navy/70 font-light text-sm md:text-base leading-relaxed max-w-md">
                Professional headshots that capture personality and presence 
                for corporate profiles and personal branding.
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
                  003
                </p>
              </div>

              {/* Image Container */}
              <Link 
                href="/gallery/dylan"
                className="block relative aspect-[3/4] w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto overflow-hidden cursor-pointer group"
              >
                <Image
                  src="/images/Gallery 3 (Dylan)/DSC04152.jpg"
                  alt="Headshots - Corporate Work"
                  fill
                  className="object-cover object-[center_35%] grayscale group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* View Project Overlay */}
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
          className="mt-20 md:mt-32 px-6 md:px-10 lg:px-20"
        >
          <p className="text-brand-navy/30 font-light text-[10px] tracking-[0.15em] uppercase">
            More projects coming soon
          </p>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative w-full bg-brand-navy py-20 md:py-32">
        <div className="px-6 md:px-10 lg:px-20">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24"
          >
            <p className="text-brand-sage font-light text-xs tracking-[0.2em] uppercase mb-2">
              About
            </p>
            <h2 
              className="font-bold text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[0.9] tracking-[-0.02em] text-brand-gray uppercase"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              The Photographer
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden">
                <Image
                  src="/images/12-09-25-FGFX8093.JPG"
                  alt="Zach Totaro"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Frame accent */}
                <div className="absolute inset-4 border border-brand-sage/30 pointer-events-none"></div>
              </div>
              <p className="text-brand-sage/60 font-light text-xs tracking-[0.15em] uppercase mt-4 text-center lg:text-left">
                Portrait by Joel Wyncott
              </p>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="max-w-lg">
                <p className="text-brand-gray/80 font-light text-base md:text-lg leading-relaxed mb-6">
                  Hey! It's so great to meet you! I am a photographer based in Bentonville, 
                  Arkansas with a deep passion for people and capturing the moments that 
                  matter most. With multiple years of experience photographing people, 
                  products, and events, my promise to you is to deliver high quality photos 
                  that freeze your special moments in time.
                </p>
                <p className="text-brand-gray/80 font-light text-base md:text-lg leading-relaxed mb-10">
                  A beautiful photo begins with the beautiful person who fills the frame 
                  and each person has a unique story to tell. I cannot wait to tell your 
                  story through meaningful photos that authentically express your true personality.
                </p>

                {/* Pull Quote */}
                <div className="border-l-2 border-brand-sage pl-6 mb-10">
                  <p className="text-brand-gray text-xl md:text-2xl font-light italic leading-relaxed">
                    "A photo lasts forever... why not make it a good one?"
                  </p>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative w-full bg-brand-gray py-20 md:py-32">
        <div className="px-6 md:px-10 lg:px-20">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24"
          >
            <p className="text-brand-navy/50 font-light text-xs tracking-[0.2em] uppercase mb-2">
              Contact
            </p>
            <h2 
              className="font-bold text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[0.9] tracking-[-0.02em] text-brand-navy uppercase"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Let's Work Together
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Side - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-10">
                <div>
                  <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase mb-3">
                    Email
                  </p>
                  <a 
                    href="mailto:totarozach@gmail.com"
                    className="text-brand-navy hover:text-brand-sage transition-colors text-xl md:text-2xl font-light flex items-center gap-3 group"
                  >
                    totarozach@gmail.com
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>

                <div>
                  <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase mb-3">
                    Location
                  </p>
                  <p className="text-brand-navy text-xl md:text-2xl font-light">
                    Bentonville, AR
                  </p>
                </div>

                <div>
                  <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase mb-3">
                    Social
                  </p>
                  <div className="space-y-3">
                    <a 
                      href="https://www.instagram.com/iamzacht/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-navy hover:text-brand-sage transition-colors text-xl md:text-2xl font-light flex items-center gap-3 group"
                    >
                      Instagram
                      <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Large decorative text */}
              <div className="mt-16 hidden lg:block">
                <p 
                  className="text-brand-navy/5 font-bold text-[20vw] leading-none"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  ZT
                </p>
              </div>
            </motion.div>

            {/* Right Side - CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col justify-center"
            >
              <div className="bg-brand-navy p-8 md:p-12">
                <p className="text-brand-sage font-light text-xs tracking-[0.2em] uppercase mb-6">
                  Ready to create?
                </p>
                <h3 
                  className="text-brand-gray font-bold text-3xl md:text-4xl leading-tight mb-6"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  Book a session and let's capture something beautiful together.
                </h3>
                <p className="text-brand-gray/60 font-light text-sm md:text-base leading-relaxed mb-8">
                  Whether you're looking for portrait photography, event coverage, or a creative collaboration, 
                  I'd love to hear about your vision.
                </p>
                <a 
                  href="mailto:totarozach@gmail.com"
                  className="inline-flex items-center gap-4 text-brand-gray hover:text-brand-sage transition-colors group"
                >
                  <span className="font-light text-sm tracking-[0.15em] uppercase">
                    Get in Touch
                  </span>
                  <span className="w-12 h-12 border border-brand-gray/30 flex items-center justify-center group-hover:border-brand-sage group-hover:bg-brand-sage group-hover:text-brand-navy transition-all">
                    <ArrowUpRight size={20} />
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-brand-navy border-t border-brand-gray/10 py-8 md:py-12">
        <div className="px-6 md:px-10 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo/Name */}
            <Link href="/" className="group">
              <p 
                className="font-bold text-2xl text-brand-gray group-hover:text-brand-sage transition-colors"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Zach Totaro
              </p>
            </Link>

            {/* Navigation */}
            <nav className="flex gap-6 md:gap-10">
              <a href="#portfolio" className="text-brand-gray/50 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
                Portfolio
              </a>
              <a href="#about" className="text-brand-gray/50 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
                About
              </a>
              <a href="#contact" className="text-brand-gray/50 hover:text-brand-gray font-light text-xs tracking-[0.15em] uppercase transition-colors">
                Contact
              </a>
            </nav>

            {/* Copyright */}
            <p className="text-brand-gray/30 font-light text-[10px] tracking-[0.1em] uppercase">
              © 2026 All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
