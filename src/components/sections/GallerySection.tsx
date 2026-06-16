'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import Image from 'next/image'

const galleryImages = [
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600',
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500',
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=700',
]

export function GallerySection() {
  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          The Atmosphere
        </SplitReveal>
        
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
              className="aspect-square rounded-lg overflow-hidden"
            >
              <Image
                src={img}
                alt={`Havana Lounge atmosphere ${i + 1}`}
                width={300}
                height={300}
                className="object-cover w-full h-full hover:scale-105 transition-transform"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}