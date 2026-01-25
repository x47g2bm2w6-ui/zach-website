'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = [
  { src: '/images/Gallery 3 (Dylan)/DSC04152.jpg', alt: 'Headshot 1' },
  { src: '/images/Gallery 3 (Dylan)/DSC04056.jpg', alt: 'Headshot 2' },
  { src: '/images/Gallery 3 (Dylan)/DSC04102.jpg', alt: 'Headshot 3' },
  { src: '/images/Gallery 3 (Dylan)/DSC04104.jpg', alt: 'Headshot 4' },
  { src: '/images/Gallery 3 (Dylan)/DSC04113.jpg', alt: 'Headshot 5' },
  { src: '/images/Gallery 3 (Dylan)/DSC04157.jpg', alt: 'Headshot 6' },
  { src: '/images/Gallery 3 (Dylan)/DSC04158.jpg', alt: 'Headshot 7' },
  { src: '/images/Gallery 3 (Dylan)/DSC04184.jpg', alt: 'Headshot 8' },
  { src: '/images/Gallery 3 (Dylan)/DSC04206.jpg', alt: 'Headshot 9' },
  { src: '/images/Gallery 3 (Dylan)/DSC04209.jpg', alt: 'Headshot 10' },
  { src: '/images/Gallery 3 (Dylan)/DSC04210.jpg', alt: 'Headshot 11' },
  { src: '/images/Gallery 3 (Dylan)/DSC04225.jpg', alt: 'Headshot 12' },
  { src: '/images/Gallery 3 (Dylan)/DSC04232.jpg', alt: 'Headshot 13' },
  { src: '/images/Gallery 3 (Dylan)/DSC04245.jpg', alt: 'Headshot 14' },
  { src: '/images/Gallery 3 (Dylan)/DSC04266.jpg', alt: 'Headshot 15' },
  { src: '/images/Gallery 3 (Dylan)/DSC04317.jpg', alt: 'Headshot 16' },
  { src: '/images/Gallery 3 (Dylan)/DSC04345.jpg', alt: 'Headshot 17' },
  { src: '/images/Gallery 3 (Dylan)/DSC04356.jpg', alt: 'Headshot 18' },
  { src: '/images/Gallery 3 (Dylan)/DSC04436.jpg', alt: 'Headshot 19' },
  { src: '/images/Gallery 3 (Dylan)/DSC04448.jpg', alt: 'Headshot 20' },
  { src: '/images/Gallery 3 (Dylan)/DSC04453.jpg', alt: 'Headshot 21' },
  { src: '/images/Gallery 3 (Dylan)/DSC04467.jpg', alt: 'Headshot 22' },
]

export default function DylanGallery() {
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
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 p-6 md:p-10">
        <div className="flex justify-between items-center">
          <Link 
            href="/#portfolio" 
            className="flex items-center gap-2 text-brand-navy hover:text-brand-sage transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="editorial-thin text-xs">Back</span>
          </Link>
          <p className="editorial-thin text-brand-sage text-xs">
            Gallery 03
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="editorial-thin text-brand-sage text-xs mb-4">
              Portrait Session
            </p>
            <h1 className="editorial-display text-6xl md:text-8xl lg:text-9xl text-brand-navy mb-6">
              DYLAN
            </h1>
            <div className="editorial-rule mb-8" />
            <p className="text-brand-navy/60 text-sm md:text-base font-light max-w-xl leading-relaxed">
              Capturing authentic moments and genuine expressions through 
              intentional photography.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Grid - Masonry Style */}
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-7xl mx-auto">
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
                <div className="relative overflow-hidden bg-neutral-100">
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
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-12 border-t border-brand-navy/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            className="editorial-display text-2xl text-brand-navy hover:text-brand-sage transition-colors"
          >
            Zach Totaro
          </Link>
          <p className="editorial-thin text-brand-sage text-xs">
            © 2026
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
