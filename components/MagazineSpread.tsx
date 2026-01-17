'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function MagazineSpread() {
  const [currentSpread, setCurrentSpread] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const turnPage = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSpread(currentSpread === 0 ? 1 : 0)
      setIsAnimating(false)
    }, 600)
  }

  return (
    <section className="py-24 md:py-40 bg-neutral-900 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="editorial-thin text-brand-sage text-xs mb-4">
            Featured Work
          </p>
          <h2 className="editorial-display text-5xl md:text-7xl text-brand-cream mb-4">
            PORTRAITS
          </h2>
          <p className="text-brand-cream/60 text-sm font-light max-w-xl">
            Every face tells a story. Through careful attention to light and moment, 
            I seek to reveal the authentic self.
          </p>
        </motion.div>
      </div>

      {/* Magazine Container */}
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
          style={{ perspective: '2500px' }}
        >
          {/* Floor Shadow */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-black/40 blur-3xl rounded-full" />

          {/* Magazine Book */}
          <div 
            className="relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* === SPREAD 1: Editorial + Studio === */}
            <AnimatePresence mode="wait">
              {currentSpread === 0 && (
                <motion.div
                  key="spread1"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="grid grid-cols-1 md:grid-cols-2"
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center',
                    boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5), 0 15px 30px -10px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Paper Texture */}
                  <div 
                    className="absolute inset-0 pointer-events-none z-10 mix-blend-overlay opacity-20"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n1)'/%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Center Binding - Subtle */}
                  <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 z-30 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/[0.08] to-transparent" />
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-black/10" />
                  </div>

                  {/* LEFT PAGE - Editorial */}
                  <Link href="/gallery/liv" className="group relative">
                    <div className="bg-[#f4f2ed] p-6 md:p-10 min-h-[550px] md:min-h-[650px] flex flex-col">
                      {/* Photo */}
                      <div className="relative z-20 flex-1 flex items-center justify-center">
                        <Image
                          src="/images/DSCF4849.jpg"
                          alt="Editorial"
                          width={500}
                          height={700}
                          className="w-full max-w-sm h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes="40vw"
                        />
                      </div>

                      {/* Title */}
                      <h4 
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mt-6 text-center"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        EDITORIAL
                      </h4>
                    </div>
                  </Link>

                  {/* RIGHT PAGE - Studio */}
                  <div className="relative">
                    <Link href="/gallery/studio" className="group block">
                      <div className="bg-[#f4f2ed] p-6 md:p-10 min-h-[550px] md:min-h-[650px] flex flex-col md:flex-row items-center gap-6">
                        {/* Photo */}
                        <div className="relative z-20 flex-1 flex items-center justify-center">
                          <Image
                            src="/images/Galler 2 (Joel)/DSCF4197.jpg"
                            alt="Studio"
                            width={400}
                            height={600}
                            className="w-full max-w-xs h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                            sizes="35vw"
                          />
                        </div>

                        {/* Title - Vertical on side */}
                        <h4 
                          className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight md:writing-vertical-rl md:rotate-180"
                          style={{ fontFamily: 'var(--font-poppins)' }}
                        >
                          STUDIO
                        </h4>
                      </div>
                    </Link>

                    {/* Page Turn Hint */}
                    <motion.div
                      onClick={turnPage}
                      whileHover={{ x: -8, rotateY: -15 }}
                      className="absolute top-0 right-0 bottom-0 w-8 cursor-pointer z-40 flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(to left, rgba(0,0,0,0.06), transparent)',
                        transformOrigin: 'right center',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <motion.div
                        animate={{ x: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-neutral-400 text-xs rotate-90 whitespace-nowrap"
                      >
                        →
                      </motion.div>
                    </motion.div>

                    {/* Folded Corner Hint */}
                    <motion.div
                      onClick={turnPage}
                      whileHover={{ scale: 1.3 }}
                      className="absolute bottom-0 right-0 w-10 h-10 cursor-pointer z-40"
                      style={{
                        background: 'linear-gradient(135deg, transparent 50%, #e8e6e0 50%)',
                        boxShadow: '-1px -1px 3px rgba(0,0,0,0.08)',
                      }}
                    />
                  </div>
                </motion.div>
              )}

              {/* === SPREAD 2: Headshots === */}
              {currentSpread === 1 && (
                <motion.div
                  key="spread2"
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="grid grid-cols-1 md:grid-cols-2"
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center',
                    boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5), 0 15px 30px -10px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Paper Texture */}
                  <div 
                    className="absolute inset-0 pointer-events-none z-10 mix-blend-overlay opacity-20"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n2)'/%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Center Binding - Subtle */}
                  <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 z-30 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/[0.08] to-transparent" />
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-black/10" />
                  </div>

                  {/* LEFT PAGE - Headshots */}
                  <div className="relative">
                    {/* Back Page Hint */}
                    <motion.div
                      onClick={turnPage}
                      whileHover={{ x: 8, rotateY: 15 }}
                      className="absolute top-0 left-0 bottom-0 w-8 cursor-pointer z-40 flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(to right, rgba(0,0,0,0.06), transparent)',
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <motion.div
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-neutral-400 text-xs -rotate-90 whitespace-nowrap"
                      >
                        ←
                      </motion.div>
                    </motion.div>

                    <Link href="/gallery/dylan" className="group block">
                      <div className="bg-[#f4f2ed] p-6 md:p-10 min-h-[550px] md:min-h-[650px] flex flex-col">
                        {/* Photo */}
                        <div className="relative z-20 flex-1 flex items-center justify-center">
                          <Image
                            src="/images/Gallery 3 (Dylan)/DSC04209.jpg"
                            alt="Headshots"
                            width={500}
                            height={700}
                            className="w-full max-w-sm h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                            sizes="40vw"
                          />
                        </div>

                        {/* Title */}
                        <h4 
                          className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mt-6 text-center"
                          style={{ fontFamily: 'var(--font-poppins)' }}
                        >
                          HEADSHOTS
                        </h4>
                      </div>
                    </Link>
                  </div>

                  {/* RIGHT PAGE - Blank / Minimal */}
                  <div className="bg-[#f4f2ed] p-6 md:p-10 min-h-[550px] md:min-h-[650px] flex flex-col justify-between">
                    <div className="flex justify-end">
                      <p className="text-[8px] tracking-widest text-neutral-400">03</p>
                    </div>
                    
                    <div className="flex-1 flex items-center justify-center">
                      <p className="text-neutral-300 text-sm font-light italic text-center max-w-xs">
                        "A photo lasts forever... why not make it a good one?"
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <p className="text-4xl font-light text-neutral-200">69</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Magazine Thickness */}
            <div className="absolute -bottom-2 left-2 right-2 h-3 bg-gradient-to-b from-[#eae8e3] to-[#dcdad5] rounded-b-sm" />
            <div className="absolute -bottom-3 left-4 right-4 h-2 bg-gradient-to-b from-[#dcdad5] to-[#cdcbc6] rounded-b-sm opacity-80" />
          </div>
        </motion.div>
      </div>

      {/* Page Indicator */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-8">
        <div className="flex justify-center items-center gap-3">
          <button
            onClick={() => setCurrentSpread(0)}
            className={`w-2 h-2 rounded-full transition-colors ${currentSpread === 0 ? 'bg-brand-orange' : 'bg-brand-cream/30'}`}
          />
          <button
            onClick={() => setCurrentSpread(1)}
            className={`w-2 h-2 rounded-full transition-colors ${currentSpread === 1 ? 'bg-brand-orange' : 'bg-brand-cream/30'}`}
          />
        </div>
        <p className="editorial-caption text-brand-sage text-center mt-4">
          Click the page corner to turn
        </p>
      </div>
    </section>
  )
}
