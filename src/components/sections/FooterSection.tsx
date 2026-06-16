'use client'
import Link from 'next/link'
import { InstagramIcon } from '@/components/ui/InstagramIcon'

export function FooterSection() {
  return (
    <footer className="bg-[var(--foreground)] text-[var(--surface)] py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">Havana Lounge</h3>
            <p className="text-sm opacity-80">
              Where tropical warmth meets urban sophistication in the heart of Kyanja.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#cocktails" className="opacity-80 hover:opacity-100">Cocktails</Link></li>
              <li><Link href="#events" className="opacity-80 hover:opacity-100">Events</Link></li>
              <li><Link href="#location" className="opacity-80 hover:opacity-100">Location</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/havanaloungeug" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/256768435399" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100"
                aria-label="WhatsApp"
              >
                <svg className="h-5 w-5" viewBox="0 0 32 32" fill="currentColor">
                  <path d="M16 0C7.16 0 0 7.16 0 16c0 3.89 1.12 7.49 3 10.54L0 32l8.73-2.03C11.11 30.55 13.51 31.12 16 31.12 24.84 31.12 32 24 32 15.16 32 6.86 24.84 0 16 0z"/>
                </svg>
              </a>
            </div>
            <p className="text-sm mt-4 opacity-80">+256 768 435399</p>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-sm opacity-60">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}