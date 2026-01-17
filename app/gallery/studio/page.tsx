'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = [
  { src: '/images/Galler 2 (Joel)/DSCF4193.jpg', alt: 'Studio 1' },
  { src: '/images/Galler 2 (Joel)/DSCF4197.jpg', alt: 'Studio 2' },
  { src: '/images/Galler 2 (Joel)/DSCF4198.jpg', alt: 'Studio 3' },
  { src: '/images/Galler 2 (Joel)/DSCF4201.jpg', alt: 'Studio 4' },
  { src: '/images/Galler 2 (Joel)/DSCF4205.jpg', alt: 'Studio 5' },
  { src: '/images/Galler 2 (Joel)/DSCF4217.jpg', alt: 'Studio 6' },
  { src: '/images/Galler 2 (Joel)/DSCF4222.jpg', alt: 'Studio 7' },
]

export default function StudioGallery() {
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

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 p-6 md:p-10">
        <div className="flex justify-between items-center">
          <Link 
            href="/#gallery" 
            className="flex items-center gap-2 text-brand-cream hover:text-brand-orange transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="editorial-thin text-xs">Back</span>
          </Link>
          <p className="editorial-thin text-brand-sage text-xs">
            Gallery 02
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
              Studio Session
            </p>
            <h1 className="editorial-display text-6xl md:text-8xl lg:text-9xl text-brand-cream mb-6">
              STUDIO
            </h1>
            <div className="editorial-rule mb-8" />
            <p className="text-brand-cream/60 text-sm md:text-base font-light max-w-xl leading-relaxed">
              A controlled environment where lighting meets intention. 
              Studio portraits that capture personality and presence.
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
                <div className="relative overflow-hidden bg-neutral-900">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={1600}
                    className="w-full h-auto hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="px-6 md:px-10 py-24 border-t border-brand-cream/10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="pull-quote text-brand-cream">
              "A photo lasts forever... why not make it a good one?"
            </p>
            <p className="editorial-thin text-brand-sage text-xs mt-6">
              — Zach Totaro
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-12 border-t border-brand-cream/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            className="editorial-display text-2xl text-brand-cream hover:text-brand-orange transition-colors"
          >
            Zach Totaro
          </Link>
          <p className="editorial-thin text-brand-sage text-xs">
            © 2025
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
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 p-2 text-brand-cream hover:text-brand-orange transition-colors z-10"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToPrevious() }}
              className="absolute left-4 md:left-8 p-2 text-brand-cream hover:text-brand-orange transition-colors z-10"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToNext() }}
              className="absolute right-4 md:right-8 p-2 text-brand-cream hover:text-brand-orange transition-colors z-10"
            >
              <ChevronRight size={40} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full h-full max-w-6xl max-h-[85vh] m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 editorial-thin text-brand-sage text-xs">
              {selectedIndex + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
