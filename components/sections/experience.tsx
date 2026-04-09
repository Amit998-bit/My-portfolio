'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, Calendar, MapPin } from 'lucide-react'
import { TextScramble } from '@/components/text-scramble'

const experiences = [
  {
    company: 'Highxbrand India Pvt. Ltd.',
    position: 'Full Stack Developer',
    duration: 'Dec 2024 - Present',

    location: 'On-site',
    description: [
      'Developed and maintained full-stack applications using React.js, Node.js, Express.js, and MongoDB',
      'Built e-commerce modules, admin dashboards, and internal tools to support business operations',
      'Worked on payment-related features, authentication, and user management',
      'Improved code quality and application performance through reusable components and optimized APIs',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    company: 'Lavi Software & Technology Pvt. Ltd.',
    position: 'Web Developer',
    duration: 'Mar 2024 - Dec 2024',
    location: 'On-site',
    description: [
      'Developed UI components for the Gramapays Payment Gateway using HTML, CSS, JavaScript, and React.js',
      'Integrated Laravel-based backend APIs for secure authentication and transaction handling',
      'Implemented security enhancements including basic encryption and authentication workflows',
      'Added key modules such as payment processing, transaction history, and account management',
      'Optimized frontend code for faster loading and consistent performance across devices',
    ],
    technologies: ['React.js', 'JavaScript', 'Laravel', 'HTML/CSS', 'Payment APIs'],
  },

  {
    company: 'GenX eSolutions Pvt. Ltd.',
    position: 'Frontend Developer',
    duration: 'Feb 2023 - Mar 2024',
    location: 'On-site',
    description: [
      'Built responsive user interfaces using HTML, CSS, JavaScript, and React.js',
      'Integrated REST APIs and improved UI consistency across multiple web applications',
      'Improved application performance and ensured cross-browser compatibility',
      'Managed project codebase using Git and documented UI components',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML/CSS', 'REST APIs', 'Git'],
  },
  {
    company: 'Hitachi Systems India Pvt. Ltd.',
    position: 'Management Trainee',
    duration: 'Jan 2022 - Feb 2023',
    location: 'On-site',
    description: [
      'Developed UI screens using HTML, CSS, JavaScript, and React.js',
      'Performed testing, debugging, and UI optimizations',
      'Assisted senior developers in building production-ready modules',
      'Ensured responsive, cross-device performance of web pages',
    ],
    technologies: ['HTML/CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm mb-4"
            >
              MY JOURNEY
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <TextScramble text="Work" className="mr-2" />
              <span className="gradient-text animate-gradient">Experience</span>
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              A timeline of my professional journey and the companies {"I've"} had the pleasure to work with
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 w-px h-full bg-gradient-to-b from-primary via-accent to-primary transform md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'
                  }`}
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.6 + index * 0.2 }}
                  className={`absolute top-0 w-4 h-4 rounded-full bg-primary glow ${index % 2 === 0
                    ? 'left-0 md:left-auto md:-right-2 transform md:translate-x-1/2'
                    : 'left-0 md:-left-2 transform md:-translate-x-1/2'
                    }`}
                />

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass glass-hover rounded-2xl p-6 ml-8 md:ml-0"
                >
                  {/* Company & Position */}
                  <div className={`mb-4 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <h3 className="text-xl font-bold text-foreground">{exp.position}</h3>
                    <div className="flex items-center gap-2 text-primary mt-1 flex-wrap">
                      <Building2 className="w-4 h-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className={`space-y-2 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? 'md:text-right' : ''
                    }`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 ${index % 2 === 0 ? 'md:order-last' : ''
                          }`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
