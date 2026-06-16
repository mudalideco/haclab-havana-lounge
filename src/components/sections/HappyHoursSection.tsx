'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Clock } from 'lucide-react'

const happyHours = [
  { day: 'Monday-Thursday', time: '5pm-8pm', deal: '20% off all cocktails' },
  { day: 'Friday', time: '4pm-7pm', deal: '2-for-1 on house wines' },
  { day: 'Saturday-Sunday', time: '2pm-6pm', deal: 'Happy hour prices on draft beer' },
]

export function HappyHoursSection() {
  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Happy Hour Specials
        </SplitReveal>
        
        <motion.div 
          className="max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {happyHours.map((hh) => (
            <motion.div
              key={hh.day}
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="flex items-center gap-4 mb-6 last:mb-0 bg-[var(--background)] rounded-lg p-4"
            >
              <div className="p-3 bg-[var(--primary)]/10 rounded-full">
                <Clock className="h-5 w-5 text-[var(--primary)]" />
              </div>
              <div>
                <p className="font-bold text-[var(--foreground)]">{hh.day}</p>
                <p className="text-sm text-[var(--muted-foreground)]">{hh.time} — {hh.deal}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}