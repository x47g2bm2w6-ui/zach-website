'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X } from 'lucide-react'

// Add your photos here - mix of portrait and landscape orientations work best
const photos = [
  { src: '/images/Example .jpg', alt: 'Photo 1', orientation: 'portrait' },
  { src: '/images/example 2 .jpg', alt: 'Photo 2', orientation: 'landscape' },
  { src: '/images/il_fullxfull.2419319884_hp06.webp', alt: 'Photo 3', orientation: 'portrait' },
  { src: '/images/hero.jpg', alt: 'Photo 4', orientation: 'portrait' },
]

export default function PhotoGrid() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 md:py-32 bg-brand-dark">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="editorial-thin text-brand-sage text-xs mb-4">
              Selected Works
            </p>
            <h2 className="editorial-display text-5xl md:text-7xl text-brand-cream">
              THE<br />
              <span className="text-brand-orange">GALLERY</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-brand-cream/60 text-sm font-light leading-relaxed">
              A curated collection of moments, each frame a deliberate choice 
              in the ongoing conversation between light and subject.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Magazine-Style Asymmetric Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {photos.map((photo, index) => {
            // Create asymmetric layout
            const layouts = [
              'col-span-12 md:col-span-8',
              'col-span-12 md:col-span-4',
              'col-span-12 md:col-span-5',
              'col-span-12 md:col-span-7',
            ]
            const aspects = [
              'aspect-[4/3]',
              'aspect-[3/4]',
              'aspect-[3/4]',
              'aspect-[16/10]',
            ]
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`${layouts[index % layouts.length]} magazine-image cursor-pointer`}
                onClick={() => setSelectedPhoto(index)}
              >
                <div className={`relative ${aspects[index % aspects.length]} overflow-hidden bg-neutral-900`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors duration-500 flex items-end p-6 opacity-0 hover:opacity-100">
                    <p className="editorial-thin text-brand-cream text-xs">
                      View
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Add More Photos CTA */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
        <div className="editorial-rule mb-8" />
        <p className="editorial-thin text-brand-sage text-xs text-center">
          Add your photos to /public/images and update PhotoGrid.tsx
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 p-2 text-brand-cream hover:text-brand-orange transition-colors"
            >
              <X size={32} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedPhoto].src}
                alt={photos[selectedPhoto].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
