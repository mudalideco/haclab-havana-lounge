'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Crown, Sofa, Wine } from 'lucide-react'

const vipFeatures = [
  { icon: Crown, title: 'Premium Seating', desc: 'Reserved lounge areas with bottle service' },
  { icon: Sofa, title: 'Private Booths', desc: 'Intimate spaces for special occasions' },
  { icon: Wine, title: 'Exclusive Drinks', desc: 'VIP-only cocktail menu' },
]

export function VipSection() {
  return (
    <section className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          VIP Experience
        </SplitReveal>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {vipFeatures.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-[var(--primary)]/10 rounded-full flex items-center justify-center">
                <feature.icon className="h-8 w-8 text-[var(--primary)]" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-[var(--foreground)]">{feature.title}</h3>
              <p className="text-sm text-[var(--muted-foreground)]">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}