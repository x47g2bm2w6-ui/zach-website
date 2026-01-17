'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

interface Gallery {
  id: string
  title: string
  description: string
  image: string
  href: string
}

const galleries: Gallery[] = [
  {
    id: 'liv',
    title: 'LIV',
    description: 'A portrait session exploring light, emotion, and authentic expression. Each frame captures a unique moment in time.',
    image: '/images/Gallery 1 (Liv)/DSCF4744.jpg',
    href: '/gallery/liv',
  },
  {
    id: 'studio',
    title: 'STUDIO',
    description: 'A controlled environment where lighting meets intention. Studio portraits that capture personality and presence.',
    image: '/images/Galler 2 (Joel)/DSCF4193.jpg',
    href: '/gallery/studio',
  },
  {
    id: 'dylan',
    title: 'DYLAN',
    description: 'Capturing authentic moments and genuine expressions through intentional photography.',
    image: '/images/Gallery 3 (Dylan)/DSC04209.jpg',
    href: '/gallery/dylan',
  },
]

interface GalleryCardProps {
  gallery: Gallery
}

function GalleryCard({ gallery }: GalleryCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative cursor-pointer w-full max-w-[320px] h-[420px]"
      style={{
        perspective: '1000px',
      }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <Link href={gallery.href} className="block w-full h-full">
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Front - Photo */}
          <div
            className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <Image
              src={gallery.image}
              alt={gallery.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
            {/* Subtle border glow */}
            <div className="absolute inset-0 border border-brand-cream/20 rounded-lg pointer-events-none" />
            {/* Title overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
              <p className="editorial-display text-2xl text-brand-cream">{gallery.title}</p>
            </div>
          </div>

          {/* Back - Description */}
          <div
            className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl flex flex-col justify-center items-center p-8 text-center"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: 'linear-gradient(135deg, #1a1a1a 0%, #080604 100%)',
            }}
          >
            <div className="absolute inset-0 border border-brand-orange/40 rounded-lg pointer-events-none" />
            <p className="editorial-thin text-brand-sage text-xs mb-4">Gallery</p>
            <h3 className="editorial-display text-3xl text-brand-orange mb-5">{gallery.title}</h3>
            <p className="text-brand-cream/70 text-sm font-light leading-relaxed mb-8">
              {gallery.description}
            </p>
            <span className="editorial-thin text-brand-cream text-xs flex items-center gap-2 hover:text-brand-orange transition-colors">
              View Gallery <span className="text-brand-orange">→</span>
            </span>
          </div>
        </motion.div>
      </Link>
    </div>
  )
}

export default function FloatingGalleries() {
  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-center py-24 px-6 md:px-10"
      style={{ backgroundColor: '#080604' }}
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="editorial-thin text-brand-sage text-xs mb-2">Explore</p>
          <h2 className="editorial-display text-4xl md:text-5xl text-brand-cream">
            GALLERIES
          </h2>
        </motion.div>
      </div>

      {/* Gallery Cards */}
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10">
          {galleries.map((gallery, index) => (
            <motion.div
              key={gallery.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="w-full max-w-[320px]"
            >
              <GalleryCard gallery={gallery} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle hint */}
      <div className="text-center mt-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="editorial-thin text-brand-sage/50 text-xs"
        >
          Hover to reveal • Click to explore
        </motion.p>
      </div>
    </section>
  )
}
