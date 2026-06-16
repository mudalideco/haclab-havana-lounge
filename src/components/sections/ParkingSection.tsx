'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Car, MapPin, Clock } from 'lucide-react'

export function ParkingSection() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Getting Here
        </SplitReveal>
        
        <motion.div
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-center p-6 bg-[var(--background)] rounded-lg"
          >
            <Car className="h-10 w-10 text-[var(--primary)] mx-auto mb-4" />
            <h3 className="font-bold text-[var(--foreground)] mb-2">Secure Parking</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Dedicated secure parking available behind Kensington Apartments
            </p>
          </motion.div>
          
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-center p-6 bg-[var(--background)] rounded-lg"
          >
            <MapPin className="h-10 w-10 text-[var(--primary)] mx-auto mb-4" />
            <h3 className="font-bold text-[var(--foreground)] mb-2">Easy Access</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              5 minutes from Ntinda, 10 minutes from Kololo
            </p>
          </motion.div>
          
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-center p-6 bg-[var(--background)] rounded-lg"
          >
            <Clock className="h-10 w-10 text-[var(--primary)] mx-auto mb-4" />
            <h3 className="font-bold text-[var(--foreground)] mb-2">Valet Evenings</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Valet service Friday-Saturday from 6PM
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}