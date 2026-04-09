'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Server, Globe, Rocket } from 'lucide-react'
import { TextScramble } from '@/components/text-scramble'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-documented code',
  },
  {
    icon: Server,
    title: 'Full Stack',
    description: 'End-to-end development from database to user interface',
  },
  {
    icon: Globe,
    title: 'VPS Expert',
    description: 'Server deployment with Nginx, PM2, SSL, and Ubuntu',
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Optimized applications for speed and scalability',
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm mb-4"
            >
              GET TO KNOW ME
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <TextScramble text="About" className="mr-2" />
              <span className="gradient-text animate-gradient">Me</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="glass rounded-2xl p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {"I'm a"} <span className="text-primary font-semibold">Full Stack Developer</span> with 
                  <span className="text-primary font-semibold"> 3+ years</span> of experience building responsive, 
                  scalable, and user-focused applications using the MERN stack.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Strong expertise in <span className="text-primary font-semibold">React.js, Node.js, Express.js, and MongoDB</span> with 
                  practical deployment experience on VPS servers (Ubuntu) using Nginx, PM2, SSH, and SSL.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Hands-on experience developing <span className="text-primary font-semibold">payment systems, admin dashboards, 
                  e-commerce applications</span>, and real-time portals. Skilled in domain management, hosting 
                  configurations, and Google Workspace setup.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Focused on <span className="text-primary font-semibold">clean code, optimized performance</span>, and 
                  delivering reliable production-ready solutions. {"Let's"} build something amazing together!
                </p>
              </div>
            </motion.div>

            {/* Right Column - Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass glass-hover rounded-2xl p-6 text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {[
              { value: '3+', label: 'Years Experience' },
              { value: '50+', label: 'Projects Completed' },
              { value: '20+', label: 'Happy Clients' },
              { value: '10+', label: 'Technologies' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text animate-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
