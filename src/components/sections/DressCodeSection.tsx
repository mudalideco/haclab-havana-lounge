'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Shirt, Sparkles, Glasses, Footprints } from 'lucide-react'

const dressCodeItems = [
  { icon: Shirt, title: 'Smart Casual', desc: 'Collared shirts, neat attire encouraged' },
  { icon: Sparkles, title: 'Upscale', desc: 'Elevated but comfortable style' },
  { icon: Glasses, title: 'No Sportswear', desc: 'Gym wear not permitted after 8PM' },
  { icon: Footprints, title: 'Clean Shoes', desc: 'No flip-flops after sunset' }
]

export function DressCodeSection() {
  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Dress Code
        </SplitReveal>
        
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {dressCodeItems.map((item, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                className="flex items-start gap-4 bg-[var(--surface)] rounded-lg p-6"
              >
                <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-6 w-6 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--foreground)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.p
            className="text-center mt-8 text-[var(--muted-foreground)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our dress code maintains the upscale atmosphere while staying welcoming. 
            When in doubt, smart casual with a touch of style never fails.
          </motion.p>
        </div>
      </div>
    </section>
  )
}