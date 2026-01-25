'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = [
  '/images/Gallery 1 (Liv)/DSCF4744.jpg',
  '/images/Gallery 1 (Liv)/DSCF4756.jpg',
  '/images/Gallery 1 (Liv)/DSCF4758.jpg',
  '/images/Gallery 1 (Liv)/DSCF4768.jpg',
  '/images/Gallery 1 (Liv)/DSCF4774.jpg',
  '/images/Gallery 1 (Liv)/DSCF4781.jpg',
  '/images/Gallery 1 (Liv)/DSCF4787.jpg',
  '/images/Gallery 1 (Liv)/DSCF4789.jpg',
  '/images/Gallery 1 (Liv)/DSCF4793.jpg',
  '/images/Gallery 1 (Liv)/DSCF4799.jpg',
  '/images/Gallery 1 (Liv)/DSCF4806.jpg',
  '/images/Gallery 1 (Liv)/DSCF4810.jpg',
  '/images/Gallery 1 (Liv)/DSCF4846-2.jpg',
  '/images/Gallery 1 (Liv)/DSCF4854.jpg',
  '/images/Gallery 1 (Liv)/DSCF4869.jpg',
  '/images/Gallery 1 (Liv)/DSCF4870.jpg',
]

export default function LivGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedPhoto(index)
  const closeLightbox = () => setSelectedPhoto(null)
  const nextPhoto = () => setSelectedPhoto((prev) => prev !== null ? (prev + 1) % photos.length : 0)
  const prevPhoto = () => setSelectedPhoto((prev) => prev !== null ? (prev - 1 + photos.length) % photos.length : 0)

  // Preload adjacent images for faster navigation
  useEffect(() => {
    if (selectedPhoto !== null) {
      const nextIndex = (selectedPhoto + 1) % photos.length
      const prevIndex = (selectedPhoto - 1 + photos.length) % photos.length
      const next2Index = (selectedPhoto + 2) % photos.length
      
      // Preload next, previous, and 2 ahead
      const preloadImages = [photos[nextIndex], photos[prevIndex], photos[next2Index]]
      preloadImages.forEach(src => {
        const img = new window.Image()
        img.src = src
      })
    }
  }, [selectedPhoto])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto === null) return
      if (e.key === 'ArrowRight') nextPhoto()
      if (e.key === 'ArrowLeft') prevPhoto()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhoto])

  return (
    <main className="min-h-screen bg-brand-gray">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-brand-gray/80 backdrop-blur-sm">
        <div className="px-6 md:px-10 lg:px-20 py-6 flex justify-between items-center">
          <Link 
            href="/#portfolio"
            className="flex items-center gap-3 text-brand-navy hover:text-brand-sage transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-light text-xs tracking-[0.15em] uppercase">Back</span>
          </Link>
          
          <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase">
            001 — Portrait Series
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
            (2025)
          </p>
          <h1 
            className="font-bold text-[15vw] md:text-[10vw] lg:text-[8vw] leading-[0.85] tracking-[-0.03em] text-brand-navy"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Liv.
          </h1>
          <p className="text-brand-navy/60 font-light text-lg md:text-xl italic mt-4 mb-8">
            an experimental shoot
          </p>
          <p className="text-brand-navy/70 font-light text-base md:text-lg leading-relaxed max-w-2xl">
            A portrait session exploring light, shadow, and authentic emotion. 
            Each frame captures a unique moment of vulnerability and strength, 
            creating a visual narrative that speaks to the human experience.
          </p>
        </motion.div>
      </section>

      {/* Editorial Photo Grid */}
      <section className="px-6 md:px-10 lg:px-20 pb-24">
        {/* First Row - Large + Small */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-4 md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 relative aspect-[4/3] cursor-pointer overflow-hidden group rounded-lg"
            onClick={() => openLightbox(0)}
          >
            <Image
              src={photos[0]}
              alt="Liv portrait"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 relative aspect-[3/4] cursor-pointer overflow-hidden group rounded-lg"
            onClick={() => openLightbox(1)}
          >
            <Image
              src={photos[1]}
              alt="Liv portrait"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </motion.div>
        </div>

        {/* Second Row - Three Equal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          {photos.slice(2, 5).map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-[3/4] cursor-pointer overflow-hidden group rounded-lg"
              onClick={() => openLightbox(index + 2)}
            >
              <Image
                src={photo}
                alt="Liv portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Third Row - Full Width */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-4 md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-12 relative aspect-[16/9] cursor-pointer overflow-hidden group rounded-lg"
            onClick={() => openLightbox(5)}
          >
            <Image
              src={photos[5]}
              alt="Liv portrait"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="100vw"
            />
          </motion.div>
        </div>

        {/* Fourth Row - Two Large */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
          {photos.slice(6, 8).map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-[4/5] cursor-pointer overflow-hidden group rounded-lg"
              onClick={() => openLightbox(index + 6)}
            >
              <Image
                src={photo}
                alt="Liv portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Fifth Row - Small + Large */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-4 md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 relative aspect-[3/4] cursor-pointer overflow-hidden group rounded-lg"
            onClick={() => openLightbox(8)}
          >
            <Image
              src={photos[8]}
              alt="Liv portrait"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 relative aspect-[4/3] cursor-pointer overflow-hidden group rounded-lg"
            onClick={() => openLightbox(9)}
          >
            <Image
              src={photos[9]}
              alt="Liv portrait"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </motion.div>
        </div>

        {/* Sixth Row - Three Photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          {photos.slice(10, 13).map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-[3/4] cursor-pointer overflow-hidden group rounded-lg"
              onClick={() => openLightbox(index + 10)}
            >
              <Image
                src={photo}
                alt="Liv portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Final Row - Remaining Photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {photos.slice(13).map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="md:col-span-4 relative aspect-[3/4] cursor-pointer overflow-hidden group rounded-lg"
              onClick={() => openLightbox(index + 13)}
            >
              <Image
                src={photo}
                alt="Liv portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-navy/95 backdrop-blur-sm flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-2 text-brand-gray hover:text-white transition-colors"
            >
              <ChevronRight size={40} />
            </button>

            <motion.div
              key={selectedPhoto}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-[90vw] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedPhoto]}
                alt={`Liv portrait ${selectedPhoto + 1}`}
                width={1200}
                height={1800}
                priority
                className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
                sizes="100vw"
              />
            </motion.div>

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-gray/60 font-light text-sm">
              {selectedPhoto + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
