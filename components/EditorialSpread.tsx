'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

interface SpreadImage {
  src: string
  alt: string
  span: string
  aspect?: string
  link?: string
}

interface Spread {
  id: number
  title: string
  subtitle: string
  description: string
  images: SpreadImage[]
  layout: string
}

// Photo placeholders - Replace with your own photos!
const spreads: Spread[] = [
  {
    id: 1,
    title: 'MOMENTS',
    subtitle: 'Fleeting & Forever',
    description: 'The space between seconds where everything aligns—light, emotion, presence. These are the moments I live for.',
    images: [
      { src: '/images/il_fullxfull.2419319884_hp06.webp', alt: 'Moment 1', span: 'col-span-12' },
    ],
    layout: 'full',
  },
]

export default function EditorialSpread() {
  return (
    <section className="py-24 md:py-32 bg-black">
      {spreads.map((spread, spreadIndex) => (
        <div key={spread.id} className="mb-32 last:mb-0">
          {/* Section Header */}
          <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-12 gap-4"
            >
              <div className="col-span-12 md:col-span-2">
                <p className="editorial-thin text-brand-sage text-xs">
                  0{spread.id}
                </p>
              </div>
              <div className="col-span-12 md:col-span-6">
                <h2 className="editorial-display text-5xl md:text-7xl lg:text-8xl text-brand-cream mb-4">
                  {spread.title}
                </h2>
                <p className="editorial-thin text-brand-orange text-sm">
                  {spread.subtitle}
                </p>
              </div>
              <div className="col-span-12 md:col-span-4 flex items-end">
                <p className="text-brand-cream/60 text-sm font-light leading-relaxed">
                  {spread.description}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Editorial Rule */}
          <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
            <div className="editorial-rule" />
          </div>

          {/* Image Grid */}
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-12 gap-4 md:gap-6">
              {spread.images.map((image, imageIndex) => {
                const ImageContent = (
                  <>
                    <div className={`relative ${image.aspect || 'aspect-[3/4]'} overflow-hidden bg-brand-dark`}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      {image.link && (
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                          <p className="editorial-thin text-brand-orange text-xs">
                            View Gallery →
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="editorial-caption text-brand-sage mt-3">
                      {image.alt}
                    </p>
                  </>
                )

                return (
                  <motion.div
                    key={imageIndex}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: imageIndex * 0.2 }}
                    className={`${image.span} magazine-image self-start`}
                  >
                    {image.link ? (
                      <Link href={image.link} className="block cursor-pointer">
                        {ImageContent}
                      </Link>
                    ) : (
                      ImageContent
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      ))}

      {/* Pull Quote Section */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="pull-quote text-brand-cream">
            "Photography is not about the thing photographed. It is about how that thing looks photographed."
          </p>
          <p className="editorial-thin text-brand-sage text-xs mt-6">
            — Garry Winogrand
          </p>
        </motion.div>
      </div>
    </section>
  )
}
