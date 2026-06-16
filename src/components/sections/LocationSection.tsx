'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MapPin, Clock, Phone } from 'lucide-react'

export function LocationSection() {
  return (
    <section id="location" className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Find Us
        </SplitReveal>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-[var(--background)] rounded-xl p-6 mb-4">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="h-5 w-5 text-[var(--primary)] mt-1" />
                <div>
                  <p className="font-bold text-[var(--foreground)]">Location</p>
                  <p className="text-[var(--muted-foreground)]">Behind Kensington Apartments, Kyanja Ring Road, Kampala, Uganda</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 mb-4">
                <Clock className="h-5 w-5 text-[var(--primary)] mt-1" />
                <div>
                  <p className="font-bold text-[var(--foreground)]">Hours</p>
                  <p className="text-[var(--muted-foreground)]">Mon-Sun: 2pm - 2am</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[var(--primary)] mt-1" />
                <div>
                  <p className="font-bold text-[var(--foreground)]">Contact</p>
                  <p className="text-[var(--muted-foreground)]">+256 768 435399 (WhatsApp)</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[300px] bg-[var(--background)] rounded-xl flex items-center justify-center"
          >
            <p className="text-[var(--muted-foreground)]">Interactive Map Placeholder</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}