'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-16 md:py-24 bg-black border-t border-brand-cream/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Large Footer Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h3 className="editorial-display text-4xl md:text-6xl lg:text-7xl text-brand-cream">
            ZACH TOTARO
          </h3>
          <p className="editorial-thin text-brand-sage text-xs mt-4">
            Photography & Visual Stories
          </p>
        </motion.div>

        <div className="editorial-rule mb-10" />

        {/* Footer Grid */}
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4">
            <p className="editorial-thin text-brand-sage text-xs mb-3">
              Navigation
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#home" className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm">
                Home
              </a>
              <a href="#gallery" className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm">
                Gallery
              </a>
              <a href="#about" className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm">
                About
              </a>
              <a href="#contact" className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm">
                Contact
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4">
            <p className="editorial-thin text-brand-sage text-xs mb-3">
              Connect
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm"
              >
                Instagram
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm"
              >
                Twitter
              </a>
              <a 
                href="mailto:hello@zachtotaro.com"
                className="text-brand-cream/60 hover:text-brand-orange transition-colors text-sm"
              >
                Email
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 md:text-right">
            <p className="editorial-thin text-brand-sage text-xs mb-3">
              Legal
            </p>
            <p className="text-brand-cream/40 text-sm">
              © {currentYear} Zach Totaro
            </p>
            <p className="text-brand-cream/40 text-sm">
              All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
