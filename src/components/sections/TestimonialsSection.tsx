'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Star } from 'lucide-react'

const testimonials = [
  { quote: 'Best lounge vibes in Kyanja! The cocktails are incredible.', author: 'Sarah K.', rating: 5 },
  { quote: 'Perfect spot for Friday nights with friends.', author: 'Mike E.', rating: 5 },
  { quote: 'Love the tropical theme and warm atmosphere.', author: 'Jenny L.', rating: 4 },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          What Our Guests Say
        </SplitReveal>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="bg-[var(--surface)] rounded-xl p-6 shadow-sm"
            >
              <div className="flex mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`h-4 w-4 ${j < t.rating ? 'fill-[var(--primary)] text-[var(--primary)]' : 'text-[var(--muted)]'}`} />
                ))}
              </div>
              <p className="text-[var(--foreground)] mb-4">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-sm text-[var(--muted-foreground)]">— {t.author}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}