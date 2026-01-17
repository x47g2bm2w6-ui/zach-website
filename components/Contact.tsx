'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="editorial-thin text-brand-sage text-xs mb-6">
            Let's Work Together
          </p>
          <h2 className="editorial-display text-6xl md:text-8xl lg:text-9xl text-brand-cream">
            GET IN
          </h2>
          <h2 className="editorial-display text-6xl md:text-8xl lg:text-9xl text-brand-orange -mt-2 md:-mt-4">
            TOUCH
          </h2>
        </motion.div>

        <div className="editorial-rule mb-16" />

        <div className="grid grid-cols-12 gap-10">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 md:col-span-4"
          >
            <div className="space-y-10">
              <div>
                <p className="editorial-thin text-brand-sage text-xs mb-3">
                  Email
                </p>
                <a 
                  href="mailto:hello@zachtotaro.com"
                  className="text-brand-cream hover:text-brand-orange transition-colors text-lg md:text-xl font-light flex items-center gap-2 group"
                >
                  hello@zachtotaro.com
                  <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>

              <div>
                <p className="editorial-thin text-brand-sage text-xs mb-3">
                  Location
                </p>
                <p className="text-brand-cream text-lg md:text-xl font-light">
                  United States
                </p>
              </div>

              <div>
                <p className="editorial-thin text-brand-sage text-xs mb-3">
                  Social
                </p>
                <div className="space-y-2">
                  <a 
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-cream hover:text-brand-orange transition-colors text-lg md:text-xl font-light flex items-center gap-2 group"
                  >
                    Instagram
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a 
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-cream hover:text-brand-orange transition-colors text-lg md:text-xl font-light flex items-center gap-2 group"
                  >
                    Twitter
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-12 md:col-span-8"
          >
            {isSubmitted ? (
              <div className="h-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <p className="editorial-display text-4xl md:text-5xl text-brand-cream mb-4">
                    Thank You
                  </p>
                  <p className="text-brand-cream/60 font-light">
                    I'll get back to you soon.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="editorial-thin text-brand-sage text-xs block mb-3">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-brand-cream/20 pb-3 text-brand-cream font-light focus:border-brand-orange outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="editorial-thin text-brand-sage text-xs block mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-brand-cream/20 pb-3 text-brand-cream font-light focus:border-brand-orange outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="editorial-thin text-brand-sage text-xs block mb-3">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-brand-cream/20 pb-3 text-brand-cream font-light focus:border-brand-orange outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex items-center gap-4 text-brand-cream hover:text-brand-orange transition-colors disabled:opacity-50"
                >
                  <span className="editorial-thin text-sm">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  <span className="w-12 h-12 border border-brand-cream/20 flex items-center justify-center group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-brand-dark transition-all">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
