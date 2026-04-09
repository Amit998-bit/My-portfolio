'use client'

import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface TextScrambleProps {
  text: string
  className?: string
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'

export function TextScramble({ text, className }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isAnimating, setIsAnimating] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView && !isAnimating) {
      setIsAnimating(true)
      let iteration = 0
      const maxIterations = text.length * 3

      const interval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' '
              if (index < iteration / 3) return text[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join('')
        )

        iteration++
        if (iteration >= maxIterations) {
          clearInterval(interval)
          setDisplayText(text)
        }
      }, 30)

      return () => clearInterval(interval)
    }
  }, [isInView, text, isAnimating])

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      className={className}
    >
      {displayText}
    </motion.span>
  )
}
