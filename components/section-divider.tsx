'use client'

import { motion } from 'framer-motion'

export function SectionDivider() {
  return (
    <div className="relative h-24 overflow-hidden">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <motion.div
          className="absolute w-4 h-4 bg-primary rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
    </div>
  )
}
