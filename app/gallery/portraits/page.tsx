'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = [
  { src: '/images/Portraits/10-15-24-2.jpg', alt: 'Portrait 1' },
  { src: '/images/Portraits/10-15-24-3.jpg', alt: 'Portrait 2' },
  { src: '/images/Portraits/10-15-24-5.jpg', alt: 'Portrait 3' },
  { src: '/images/Portraits/10-15-24-9.jpg', alt: 'Portrait 4' },
  { src: '/images/Portraits/10-15-24-10.jpg', alt: 'Portrait 5' },
  { src: '/images/Portraits/10-15-24-13.jpg', alt: 'Portrait 6' },
  { src: '/images/Portraits/10-15-24-14.jpg', alt: 'Portrait 7' },
  { src: '/images/Portraits/10-15-24-16.jpg', alt: 'Portrait 8' },
  { src: '/images/Portraits/10-15-24-18.jpg', alt: 'Portrait 9' },
  { src: '/images/Portraits/10-15-24-20.jpg', alt: 'Portrait 10' },
  { src: '/images/Portraits/10-15-24-23.jpg', alt: 'Portrait 11' },
  { src: '/images/Portraits/10-15-24-24.jpg', alt: 'Portrait 12' },
  { src: '/images/Portraits/10-15-24-26.jpg', alt: 'Portrait 13' },
  { src: '/images/Portraits/10-15-24-27.jpg', alt: 'Portrait 14' },
  { src: '/images/Portraits/10-15-24-28.jpg', alt: 'Portrait 15' },
  { src: '/images/Portraits/DSC03620.jpg', alt: 'Portrait 16' },
]

export default function PortraitsGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? photos.length - 1 : selectedIndex - 1)
    }
  }

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === photos.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  // Preload adjacent images for faster navigation
  useEffect(() => {
    if (selectedIndex !== null) {
      const nextIndex = (selectedIndex + 1) % photos.length
      const prevIndex = (selectedIndex - 1 + photos.length) % photos.length
      const next2Index = (selectedIndex + 2) % photos.length
      
      const preloadImages = [photos[nextIndex].src, photos[prevIndex].src, photos[next2Index].src]
      preloadImages.forEach(src => {
        const img = new window.Image()
        img.src = src
      })
    }
  }, [selectedIndex])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === 'ArrowRight') goToNext()
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'Escape') setSelectedIndex(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex])

  return (
    <main className="min-h-screen bg-brand-gray">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-brand-gray/80 backdrop-blur-sm">
        <div className="px-6 md:px-10 lg:px-20 py-6 flex justify-between items-center">
          <Link 
            href="/gallery"
            className="flex items-center gap-3 text-brand-navy hover:text-brand-sage transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-light text-xs tracking-[0.15em] uppercase">Back</span>
          </Link>
          
          <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase">
            006 — Portraits
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="text-brand-navy/40 font-light text-xs tracking-[0.2em] uppercase mb-4">
            (2024)
          </p>
          <h1 
            className="font-bold text-[12vw] md:text-[8vw] lg:text-[6vw] leading-[0.85] tracking-[-0.03em] text-brand-navy"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Portraits.
          </h1>
          <p className="text-brand-navy/60 font-light text-lg md:text-xl italic mt-4 mb-8">
            authentic expressions
          </p>
          <p className="text-brand-navy/70 font-light text-base md:text-lg leading-relaxed max-w-2xl">
            Personal portrait sessions that capture the essence of who you are. 
            Natural light, genuine moments, and a relaxed atmosphere create images that truly reflect your personality.
          </p>
        </motion.div>
      </section>

      {/* Photo Grid - Masonry Style */}
      <section className="px-6 md:px-10 lg:px-20 pb-24">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="magazine-image cursor-pointer mb-4 break-inside-avoid"
              onClick={() => setSelectedIndex(index)}
            >
              <div className="relative overflow-hidden bg-neutral-100 rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={1600}
                  priority={index < 6}
                  loading={index < 6 ? 'eager' : 'lazy'}
                  className="w-full h-auto hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 lg:px-20 py-12 border-t border-brand-navy/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link 
            href="/"
            className="font-bold text-2xl text-brand-navy hover:text-brand-sage transition-colors"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Zach Totaro
          </Link>
          <p className="text-brand-navy/40 font-light text-xs tracking-[0.1em] uppercase">
            © 2026 All Rights Reserved
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-navy/95 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToPrevious() }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToNext() }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <ChevronRight size={40} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-[90vw] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].alt}
                width={1200}
                height={1800}
                priority
                className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
                sizes="100vw"
              />
            </motion.div>

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-gray/60 font-light text-sm">
              {selectedIndex + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
