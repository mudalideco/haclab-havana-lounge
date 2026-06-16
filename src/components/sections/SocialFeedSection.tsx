'use client'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import Image from 'next/image'

const socialPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
    likes: 124,
    caption: 'Sunday vibes at Havana Lounge'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
    likes: 89,
    caption: 'Craft cocktails every Friday'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
    likes: 156,
    caption: 'Live music nights'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
    likes: 97,
    caption: 'Weekend specials available'
  }
]

export function SocialFeedSection() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="container mx-auto px-4">
        <SplitReveal as="h2" className="text-3xl md:text-4xl font-bold font-heading text-center text-[var(--foreground)] mb-12">
          Social Scene
        </SplitReveal>
        
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        >
          {socialPosts.map((post, i) => (
            <motion.div
              key={post.id}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="group cursor-pointer"
            >
              <div className="aspect-square rounded-lg overflow-hidden relative">
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white text-sm">@{i + 124} likes</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-8">
          <motion.a
            href="https://instagram.com/havanaloungeug"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-[var(--primary)] text-white rounded-full font-medium hover:bg-[var(--accent)] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Follow @havanaloungeug
          </motion.a>
        </div>
      </div>
    </section>
  )
}