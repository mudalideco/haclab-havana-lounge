'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { InstagramIcon } from '@/components/ui/InstagramIcon'

export function SocialBarSection() {
  return (
    <section className="py-16 bg-[var(--primary)]">
      <div className="container mx-auto px-4 text-center">
        <SplitReveal as="h2" className="text-2xl md:text-3xl font-bold font-heading text-white mb-8">
          Join the Conversation
        </SplitReveal>
        
        <motion.div
          className="flex justify-center gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.a
            key="instagram"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            href="https://instagram.com/havanaloungeug"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            aria-label="Instagram"
          >
            <InstagramIcon className="h-6 w-6" />
          </motion.a>
        </motion.div>
        
        <motion.p
          className="text-white/80 mt-6 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Follow us for daily updates, events, and exclusive offers
        </motion.p>
      </div>
    </section>
  )
}