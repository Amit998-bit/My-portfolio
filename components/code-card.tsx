'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface CodeLine {
  content: React.ReactNode
  delay: number
}

export function CodeCard() {
  const [visibleLines, setVisibleLines] = useState<number[]>([])

  const codeLines: CodeLine[] = [
    {
      content: (
        <>
          <span className="text-gray-500">{'{'}</span>
        </>
      ),
      delay: 0,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"name"'}</span>
          <span className="text-gray-500">: </span>
          <span className="text-amber-400">{'"Amit Kumar"'}</span>
          <span className="text-gray-500">,</span>
        </>
      ),
      delay: 0.1,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"role"'}</span>
          <span className="text-gray-500">: </span>
          <span className="text-amber-400">{'"Full Stack Developer"'}</span>
          <span className="text-gray-500">,</span>
        </>
      ),
      delay: 0.2,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"experience"'}</span>
          <span className="text-gray-500">: </span>
          <span className="text-amber-400">{'"3+ Years"'}</span>
          <span className="text-gray-500">,</span>
        </>
      ),
      delay: 0.3,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"skills"'}</span>
          <span className="text-gray-500">: [</span>
          <span className="text-emerald-400">{'"React"'}</span>
          <span className="text-gray-500">, </span>
          <span className="text-emerald-400">{'"Node.js"'}</span>
          <span className="text-gray-500">, </span>
          <span className="text-emerald-400">{'"MongoDB"'}</span>
          <span className="text-gray-500">],</span>
        </>
      ),
      delay: 0.4,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"deployment"'}</span>
          <span className="text-gray-500">: [</span>
          <span className="text-emerald-400">{'"VPS"'}</span>
          <span className="text-gray-500">, </span>
          <span className="text-emerald-400">{'"Nginx"'}</span>
          <span className="text-gray-500">, </span>
          <span className="text-emerald-400">{'"PM2"'}</span>
          <span className="text-gray-500">],</span>
        </>
      ),
      delay: 0.5,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"passion"'}</span>
          <span className="text-gray-500">: </span>
          <span className="text-amber-400">{'"Building Scalable Apps"'}</span>
          <span className="text-gray-500">,</span>
        </>
      ),
      delay: 0.6,
    },
    {
      content: (
        <>
          <span className="text-cyan-400">{'"status"'}</span>
          <span className="text-gray-500">: </span>
          <span className="text-green-400 font-semibold">{'"Open to Opportunities"'}</span>
        </>
      ),
      delay: 0.7,
    },
    {
      content: (
        <>
          <span className="text-gray-500">{'}'}</span>
        </>
      ),
      delay: 0.8,
    },
  ]

  useEffect(() => {
    codeLines.forEach((_, index) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, index])
      }, 600 + index * 120)
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="relative max-w-xl mx-auto"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-2xl blur-xl opacity-50" />
      
      <div className="relative glass rounded-xl overflow-hidden border border-border/50">
        {/* Window Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-card/80 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/30" />
            </div>
            <span className="text-xs text-muted-foreground font-mono">amit.json</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-2 py-0.5 rounded bg-primary/20 text-primary font-mono">JSON</span>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-5 font-mono text-sm leading-loose bg-gradient-to-br from-background/50 to-card/30">
          {codeLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={visibleLines.includes(index) ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex items-center"
            >
              <span className="text-muted-foreground/40 w-6 text-right mr-4 select-none text-xs">
                {index + 1}
              </span>
              <span className={index > 0 && index < codeLines.length - 1 ? 'pl-4' : ''}>
                {line.content}
              </span>
              {visibleLines.includes(index) && index === visibleLines.length - 1 && index !== codeLines.length - 1 && (
                <motion.span 
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                  className="text-primary ml-0.5 font-bold"
                >
                  |
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-card/60 border-t border-border/30 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for hire
            </span>
          </div>
          <span>UTF-8 | 9 lines</span>
        </div>
      </div>
    </motion.div>
  )
}
