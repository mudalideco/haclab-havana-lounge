'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Calendar, Users, Phone, Info } from 'lucide-react'

const quickLinks = [
  { icon: Calendar, title: 'Book a Table', href: '#contact' },
  { icon: Users, title: 'Group Reservations', href: '#contact' },
  { icon: Phone, title: 'Call Us', href: 'tel:+256768435399' },
  { icon: Info, title: 'FAQs', href: '#cocktails' }
]

export function QuickLinksSection() {
  return (
    <section className="py-16 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-2xl md:text-3xl font-bold font-heading text-center text-[var(--foreground)] mb-10">
          Quick Links
        </SplitReveal>
        
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        >
          {quickLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
              className="flex flex-col items-center gap-3 p-6 bg-[var(--surface)] rounded-lg text-center hover:bg-[var(--primary)]/5 transition-colors"
              whileHover={{ scale: 1.03 }}
            >
              <link.icon className="h-8 w-8 text-[var(--primary)]" />
              <span className="font-medium text-[var(--foreground)]">{link.title}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}