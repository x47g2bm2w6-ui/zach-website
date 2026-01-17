'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Magazine Spread Layout */}
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 md:col-span-5"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 magazine-image">
              <Image
                src="/images/hero.jpg"
                alt="Zach Totaro"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <p className="editorial-caption text-brand-sage mt-4">
              Self Portrait, 2025
            </p>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-12 md:col-span-7 flex flex-col justify-center"
          >
            <p className="editorial-thin text-brand-sage text-xs mb-6">
              The Photographer
            </p>
            
            <h2 className="editorial-display text-5xl md:text-6xl lg:text-7xl text-brand-cream mb-8">
              ABOUT<br />
              <span className="text-brand-orange">ZACH</span>
            </h2>

            <div className="editorial-rule mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <p className="text-brand-cream/80 font-light leading-relaxed text-sm md:text-base">
                  I'm a photographer based in the United States with a deep passion 
                  for capturing the extraordinary within the ordinary. My journey 
                  began with a simple curiosity about light and has evolved into 
                  a dedicated pursuit of visual storytelling.
                </p>
              </div>
              <div>
                <p className="text-brand-cream/80 font-light leading-relaxed text-sm md:text-base">
                  Whether it's the subtle expressions in a portrait or the dramatic 
                  interplay of shadow and light in a landscape, I seek to create 
                  images that resonate on an emotional level and stand the test of time.
                </p>
              </div>
            </div>

            {/* Stats in Magazine Style */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-brand-cream/10">
              <div>
                <p className="editorial-display text-4xl md:text-5xl text-brand-orange">5+</p>
                <p className="editorial-thin text-brand-sage text-xs mt-2">Years</p>
              </div>
              <div>
                <p className="editorial-display text-4xl md:text-5xl text-brand-orange">500+</p>
                <p className="editorial-thin text-brand-sage text-xs mt-2">Photos</p>
              </div>
              <div>
                <p className="editorial-display text-4xl md:text-5xl text-brand-orange">50+</p>
                <p className="editorial-thin text-brand-sage text-xs mt-2">Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
