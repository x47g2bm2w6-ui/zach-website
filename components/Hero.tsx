'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: '#080604' }}
    >
      {/* Magazine Header */}
      <div className="absolute top-0 left-0 right-0 z-40 p-6 md:p-10">
        <div className="flex justify-between items-start">
          <div>
            <p className="editorial-thin text-brand-sage text-xs md:text-sm">
              Issue No. 01
            </p>
          </div>
          <div className="text-right">
            <p className="editorial-thin text-brand-sage text-xs md:text-sm">
              Photography
            </p>
          </div>
        </div>
      </div>

      {/* Main Title - Behind Image */}
      <motion.div
        style={{ y: textY }}
        className="absolute inset-0 flex items-center justify-center z-10"
      >
        <div className="text-center px-4">
          <h1 className="editorial-display text-[15vw] md:text-[12vw] text-brand-cream leading-none">
            ZACH
          </h1>
          <h1 className="editorial-display text-[15vw] md:text-[12vw] text-brand-orange leading-none -mt-4 md:-mt-8">
            TOTARO
          </h1>
        </div>
      </motion.div>

      {/* Portrait Image - In Front */}
      <motion.div
        style={{ y: imageY, opacity: imageOpacity }}
        className="absolute inset-0 z-20 flex items-end justify-center"
      >
        <div className="relative w-full h-full max-w-3xl mx-auto">
          <Image
            src="/images/hero.jpg?v=3"
            alt="Zach Totaro"
            fill
            priority
            className="object-cover object-top"
            sizes="100vw"
          />
          {/* Gradient fades for blending */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Left fade */}
            <div className="absolute top-0 left-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-[#080604] to-transparent" />
            {/* Right fade */}
            <div className="absolute top-0 right-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-[#080604] to-transparent" />
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#080604] to-transparent" />
          </div>
        </div>
      </motion.div>

      {/* Bottom Editorial Info */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="max-w-md">
              <p className="editorial-thin text-brand-sage text-xs mb-3">
                The Vision
              </p>
              <p className="text-brand-cream/70 text-sm md:text-base font-light leading-relaxed">
                A photo lasts forever... why not make it a good one?
              </p>
            </div>
            <div className="text-right">
              <p className="editorial-thin text-brand-sage text-xs mb-2">
                Scroll to Explore
              </p>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-brand-orange text-2xl"
              >
                ↓
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
