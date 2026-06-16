'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Calendar, Music, Users } from 'lucide-react'

const events = [
  { name: 'Friday Night Vibes', desc: 'Live DJ sets from 8pm till late', icon: Music, date: 'Every Friday' },
  { name: 'Ladies Night', desc: 'Special cocktails and complimentary snacks', icon: Users, date: 'Every Wednesday' },
  { name: 'Sunset Sundays', desc: 'Chill vibes with acoustic sessions', icon: Calendar, date: 'Every Sunday' },
]

export function EventsSection() {
  return (
    <section id="events" className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Upcoming Events
        </SplitReveal>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {events.map((event) => (
            <motion.div
              key={event.name}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="bg-[var(--surface)] rounded-xl p-6 shadow-sm text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-[var(--primary)]/10 rounded-full flex items-center justify-center">
                <event.icon className="h-6 w-6 text-[var(--primary)]" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-[var(--foreground)]">{event.name}</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-2">{event.date}</p>
              <p className="text-sm text-[var(--muted-foreground)]">{event.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}