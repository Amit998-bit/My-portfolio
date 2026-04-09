'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'HTML5/CSS3', level: 95 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Bootstrap 5', level: 85 },
      { name: 'Material UI', level: 80 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 90 },
      { name: 'MongoDB', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'PHP (Basic)', level: 60 },
      { name: 'Laravel (Basic)', level: 60 },
    ],
  },
  {
    title: 'Deployment / Servers',
    skills: [
      { name: 'VPS (Ubuntu)', level: 85 },
      { name: 'Nginx Reverse Proxy', level: 85 },
      { name: 'PM2', level: 90 },
      { name: 'SSL (Let\'s Encrypt)', level: 85 },
      { name: 'SSH & Domain/DNS', level: 85 },
      { name: 'GoDaddy/Hostinger/cPanel', level: 80 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 90 },
      { name: 'Formik', level: 85 },
      { name: 'NPM/Yarn', level: 90 },
      { name: 'Google Workspace', level: 80 },
    ],
  },
]

const techStack = [
  'React.js',
  'Node.js',
  'MongoDB',
  'Express.js',
  'JavaScript',
  'Tailwind CSS',
  'Git',
  'Ubuntu',
  'Nginx',
  'PM2',
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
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
              MY EXPERTISE
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Skills & <span className="gradient-text animate-gradient">Technologies</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Technologies {"I've"} been working with to build modern web applications
            </motion.p>
          </div>

          {/* Floating Tech Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {techStack.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="glass glass-hover rounded-xl px-5 py-2.5"
              >
                <span className="font-medium text-sm">{tech}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + catIndex * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary glow" />
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ delay: 0.8 + catIndex * 0.1 + skillIndex * 0.05, duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
