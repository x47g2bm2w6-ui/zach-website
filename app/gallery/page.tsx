'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

const galleries = [
  {
    id: 'liv',
    title: 'Liv.',
    subtitle: 'an experimental shoot',
    year: '2026',
    category: 'Portrait Series',
    image: '/images/Gallery 1 (Liv)/DSCF4810.jpg',
    photoCount: 16,
  },
  {
    id: 'studio',
    title: 'Studio.',
    subtitle: 'controlled lighting, raw emotion',
    year: '2026',
    category: 'Studio Session',
    image: '/images/Gallery 2 /DSCF4973.jpg',
    photoCount: 18,
  },
  {
    id: 'dylan',
    title: 'Headshots.',
    subtitle: 'corporate work',
    year: '2025',
    category: 'Portrait Series',
    image: '/images/Gallery 3 (Dylan)/DSC04152.jpg',
    photoCount: 22,
  },
  {
    id: 'seniors',
    title: 'Senior Sessions.',
    subtitle: 'celebrating milestones',
    year: '2025',
    category: 'Senior Photography',
    image: '/images/Seniors/DSC05373.jpg',
    photoCount: 15,
  },
  {
    id: 'couples',
    title: 'Couples & Engagements.',
    subtitle: 'love stories captured',
    year: '2025',
    category: 'Couples Photography',
    image: '/images/Couples/DSC02113-2.jpg',
    photoCount: 30,
  },
  {
    id: 'portraits',
    title: 'Portraits.',
    subtitle: 'authentic expressions',
    year: '2024',
    category: 'Portrait Photography',
    image: '/images/Portraits/10-15-24-5.jpg',
    photoCount: 16,
  },
  {
    id: 'events',
    title: 'Events.',
    subtitle: 'Wall Brawl 2025',
    year: '2025',
    category: 'Event Photography',
    image: '/images/Wall Brawl/DSC02329.JPG',
    photoCount: 47,
  },
]

export default function PortfolioGallery() {
  return (
    <main className="min-h-screen bg-brand-gray">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-brand-gray/80 backdrop-blur-sm">
        <div className="px-6 md:px-10 lg:px-20 py-6 flex justify-between items-center">
          <Link 
            href="/"
            className="flex items-center gap-3 text-brand-navy hover:text-brand-sage transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-light text-xs tracking-[0.15em] uppercase">Home</span>
          </Link>
          
          <p className="text-brand-navy/50 font-light text-xs tracking-[0.15em] uppercase">
            Full Portfolio
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12 px-6 md:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <p className="text-brand-navy/40 font-light text-xs tracking-[0.2em] uppercase mb-2">
            Portfolio
          </p>
          <h1 
            className="font-bold text-[10vw] md:text-[6vw] lg:text-[4vw] leading-[0.9] tracking-[-0.03em] text-brand-navy"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Selected Work
          </h1>
          <p className="text-brand-navy/60 font-light text-base md:text-lg mt-3 max-w-2xl">
            A curated collection of portrait sessions, studio work, and creative collaborations.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 md:px-10 lg:px-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {galleries.map((gallery, index) => (
            <motion.div
              key={gallery.id}
              initial={{ 
                opacity: 0, 
                y: 80,
                scale: 0.9,
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.7, 
                delay: (index % 3) * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              <Link 
                href={`/gallery/${gallery.id}`}
                className="group block"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg mb-4">
                  <Image
                    src={gallery.image}
                    alt={gallery.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/20 transition-colors duration-500" />
                  
                  {/* Project Number */}
                  <div className="absolute top-4 right-4">
                    <p className="text-white/80 font-bold text-3xl md:text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                  </div>

                  {/* View Project Button */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <ArrowUpRight size={16} className="text-brand-navy" />
                    </div>
                  </div>

                  {/* Photo Count */}
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white/80 font-light text-[10px] tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {gallery.photoCount} Photos
                    </p>
                  </div>
                </div>

                {/* Text Content */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-brand-navy/40 font-light text-[10px] tracking-[0.15em] uppercase">
                      ({gallery.year})
                    </p>
                    <div className="h-px bg-brand-navy/20 w-4"></div>
                    <p className="text-brand-navy/40 font-light text-[10px] tracking-[0.15em] uppercase truncate">
                      {gallery.category}
                    </p>
                  </div>
                  <h2 
                    className="font-bold text-xl md:text-2xl text-brand-navy group-hover:text-brand-sage transition-colors leading-tight"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    {gallery.title}
                  </h2>
                  <p className="text-brand-navy/60 font-light text-xs italic mt-1">
                    {gallery.subtitle}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 md:px-10 lg:px-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand-navy rounded-lg p-6 md:p-8 lg:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-brand-sage font-light text-xs tracking-[0.2em] uppercase mb-2">
                Let's Create Together
              </p>
              <h3 
                className="text-brand-gray font-bold text-xl md:text-2xl leading-tight"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Ready to book your own session?
              </h3>
            </div>
            <a 
              href="mailto:totarozach@gmail.com"
              className="inline-flex items-center gap-3 text-brand-gray hover:text-brand-sage transition-colors group shrink-0"
            >
              <span className="font-light text-sm tracking-[0.15em] uppercase">
                Get in Touch
              </span>
              <span className="w-10 h-10 border border-brand-gray/30 rounded-full flex items-center justify-center group-hover:border-brand-sage group-hover:bg-brand-sage group-hover:text-brand-navy transition-all">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>
        </motion.div>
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
          <nav className="flex gap-6">
            <Link href="/#about" className="text-brand-navy/50 hover:text-brand-navy font-light text-xs tracking-[0.15em] uppercase transition-colors">
              About
            </Link>
            <Link href="/#contact" className="text-brand-navy/50 hover:text-brand-navy font-light text-xs tracking-[0.15em] uppercase transition-colors">
              Contact
            </Link>
          </nav>
          <p className="text-brand-navy/40 font-light text-xs tracking-[0.1em] uppercase">
            © 2026 All Rights Reserved
          </p>
        </div>
      </footer>
    </main>
  )
}
