'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-4 py-24 min-h-[90vh] bg-[var(--background)] overflow-hidden">
      {/* Parallax background image */}
      <ParallaxLayer depth={0.2}>
        <div className="absolute inset-0 -z-10">
<Image
             src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1600"
             alt="Havana Lounge interior with warm ambient lighting and tropical vibes"
             fill
             className="object-cover opacity-20"
             priority
           />
        </div>
      </ParallaxLayer>
      
      <motion.div 
        className="flex flex-col items-center gap-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SplitReveal as="h1" className="text-5xl md:text-7xl font-bold tracking-tight font-heading text-[var(--foreground)]">
          The Havana Experience in Kyanja
        </SplitReveal>
        
        <motion.p 
          className="text-lg text-[var(--muted-foreground)] max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Where tropical warmth meets urban sophistication. Premium cocktails, curated vibes, unforgettable nights.
        </motion.p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <a
              href="#cocktails"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--primary)] px-8 text-sm font-medium text-[var(--primary-foreground)] shadow-lg transition-all hover:bg-[var(--accent)]"
            >
              View Cocktails
            </a>
          </MagneticButton>
          
          <MagneticButton>
            <a
              href="https://wa.me/256768435399"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-transparent px-8 text-sm font-medium text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--muted)]"
            >
              WhatsApp Us
            </a>
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  )
}