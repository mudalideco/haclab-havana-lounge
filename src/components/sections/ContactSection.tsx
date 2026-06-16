'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'

export function ContactSection() {
  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-4 max-w-2xl">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-6">
          Get In Touch
        </SplitReveal>
        
        <motion.p 
          className="text-center text-[var(--muted-foreground)] mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Have questions? Want to book a table? Send us a message!
        </motion.p>
        
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full h-12 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full h-12 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>
          <div>
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>
          
          <MagneticButton>
            <button
              type="submit"
              className="w-full h-12 inline-flex items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium"
            >
              Send Message
            </button>
          </MagneticButton>
        </motion.form>
      </div>
    </section>
  )
}