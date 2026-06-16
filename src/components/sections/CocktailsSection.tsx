'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'

const cocktails = [
  { name: 'Mojito Classic', price: '8,000 UGX', desc: 'Fresh mint, lime, rum, sugar' },
  { name: 'Cuba Libre', price: '7,500 UGX', desc: 'Rum, coke, lime served tall' },
  { name: 'Daiquiri Special', price: '9,000 UGX', desc: 'White rum, lime, sugar shaken' },
  { name: 'Havana Sunset', price: '8,500 UGX', desc: 'Grenadine, rum, orange juice' },
]

export function CocktailsSection() {
  return (
    <section id="cocktails" className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Signature Cocktails
        </SplitReveal>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {cocktails.map((cocktail) => (
            <motion.div
              key={cocktail.name}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="bg-[var(--surface)] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-lg mb-2 text-[var(--foreground)]">{cocktail.name}</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-3">{cocktail.desc}</p>
              <p className="font-bold text-[var(--primary)]">{cocktail.price}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}