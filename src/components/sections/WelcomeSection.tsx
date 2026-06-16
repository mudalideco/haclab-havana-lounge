'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import Image from 'next/image'

export function WelcomeSection() {
  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-[var(--foreground)] mb-6">
              Welcome to Havana Lounge
            </SplitReveal>
            <motion.p 
              className="text-[var(--muted-foreground)] mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Experience the spirit of Cuba in the heart of Kyanja. Our carefully crafted cocktails and warm ambiance create the perfect escape from the ordinary.
            </motion.p>
            <motion.p 
              className="text-[var(--muted-foreground)]"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Behind Kensington Apartments on Kyanja Ring Road, we&apos;ve created a sanctuary where tropical warmth meets urban sophistication.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800"
              alt="Havana Lounge bar interior with tropical plants and warm lighting"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}