'use client'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export function WhatsappFloatingSection() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
    >
      <motion.a
        href="https://wa.me/256768435399"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Message us on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </motion.a>
    </motion.div>
  )
}