'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Fixed Menu Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsOpen(true)}
        className={`fixed top-6 right-6 z-50 p-4 transition-all duration-300 ${
          isScrolled ? 'bg-brand-dark/80 backdrop-blur-sm' : ''
        }`}
      >
        <div className="flex flex-col gap-1.5">
          <span className="w-6 h-px bg-brand-cream" />
          <span className="w-4 h-px bg-brand-cream ml-auto" />
        </div>
      </motion.button>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-dark"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-4"
            >
              <div className="relative w-6 h-6">
                <span className="absolute top-1/2 left-0 w-6 h-px bg-brand-cream rotate-45" />
                <span className="absolute top-1/2 left-0 w-6 h-px bg-brand-cream -rotate-45" />
              </div>
            </button>

            {/* Menu Content */}
            <div className="h-full flex items-center justify-center">
              <nav className="text-center">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-4 editorial-display text-5xl md:text-7xl text-brand-cream hover:text-brand-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-10 left-10 right-10">
              <div className="flex justify-between items-end">
                <div>
                  <p className="editorial-thin text-brand-sage text-xs mb-2">
                    Get in Touch
                  </p>
                  <a href="mailto:hello@zachtotaro.com" className="text-brand-cream hover:text-brand-orange transition-colors">
                    hello@zachtotaro.com
                  </a>
                </div>
                <div className="text-right">
                  <p className="editorial-thin text-brand-sage text-xs mb-2">
                    Follow
                  </p>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-brand-cream hover:text-brand-orange transition-colors">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
