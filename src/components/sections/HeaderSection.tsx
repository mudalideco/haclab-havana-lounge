'use client'
import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import Link from 'next/link'
import { InstagramIcon } from '@/components/ui/InstagramIcon'

export function HeaderSection() {
  return (
    <motion.header 
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-heading text-2xl font-bold text-[var(--foreground)]">
          Havana Lounge
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#cocktails" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]">
            Cocktails
          </Link>
          <Link href="#events" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]">
            Events
          </Link>
          <Link href="#location" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]">
            Location
          </Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <MagneticButton>
            <a
              href="https://instagram.com/havanaloungeug"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </MagneticButton>
          
          <MagneticButton>
            <a
              href="https://wa.me/256768435399"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center justify-center rounded-lg bg-[var(--primary)] px-4 text-xs font-medium text-[var(--primary-foreground)]"
            >
              Chat
            </a>
          </MagneticButton>
        </div>
      </div>
    </motion.header>
  )
}