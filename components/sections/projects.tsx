'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TiltCard } from '@/components/tilt-card'
import { TextScramble } from '@/components/text-scramble'
import erayaimg from '../../public/projects/eraya-img.png'
import banson from '../../public/projects/banson.co.in.png'
import kimpex from '../../public/projects/kimpex-img.png'
import mohit from '../../public/projects/mohit-img.png'
import admin from '../../public/projects/mohit-img.png'




const projects = [
  {
    title: 'Eraya Home Decore E-Commerce Platform (MERN)',
    description: 'Built complete product listing, cart, checkout, and admin management. Developed secure backend APIs with Node.js and MongoDB. Designed responsive UI using React.js with optimized performance.',
    image: erayaimg,
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs'],
    liveUrl: 'https://erayahomedecor.com/',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },

  {
    title: 'Banson (Strong SEO Platform with Ecommerce Features)',
    description: 'Developed a high-performance SEO-optimized eCommerce platform with responsive UI using React.js. Implemented product listings, category management, and user-friendly navigation. Integrated backend APIs for product data, user authentication, and order handling. Focused on fast loading, clean UI/UX, and search engine visibility to improve organic traffic.',
    image: banson,
    tech: ['React.js', 'Node.js', 'MongoDB', 'HTML/CSS', 'SEO'],
    liveUrl: 'https://www.banson.co.in/',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },
  {
    title: 'Kimpex (SEO-Optimized Platform with Clean Figma-Based Design)',
    description: 'Developed a modern, SEO-optimized web platform by converting Figma designs into clean, responsive UI. Focused on pixel-perfect implementation, consistent spacing, and high-quality user experience. Integrated backend functionality using PHP and Node.js for dynamic content handling and data management. Ensured fast performance, cross-device compatibility, and strong search engine visibility.',
    image: kimpex,
    tech: ['PHP', 'Node.js', 'MongoDB', 'HTML/CSS', 'Figma', 'SEO'],
    liveUrl: 'https://www.kimpexflow.com/',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },
  {
    title: 'Mohit Tour And Travel (Strong SEO Platform with Tour and Travel Features)',
    description: 'Built a responsive and SEO-friendly tour and travel platform with modern UI using React.js. Developed features like tour package listings, inquiry forms, and dynamic content rendering. Integrated backend APIs for managing bookings, user inquiries, and travel packages. Optimized performance and structure for better search engine ranking and user experience.',
    image: mohit,
    tech: ['React.js', 'Node.js', 'MongoDB', 'HTML/CSS', 'SEO'],
    liveUrl: 'https://mohittourandtravels.com/',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },

  {
    title: 'CRM Portal (User Authentication & Lead Pipeline Management)',
    description: 'Developed a full-featured CRM portal with secure user authentication and lead pipeline management. Built interactive dashboards to track leads, user activities, and business workflows. Implemented REST APIs for lead creation, status updates, and user management. Focused on performance optimization, reusable components, and a smooth, data-driven user experience.',
    image: admin,
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'REST APIs'],
    liveUrl: '#contact',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },
  {
    title: 'Gramapays Payment Gateway',
    description: 'Built responsive UI screens for Gramapays payment gateway using React.js, HTML, CSS, JavaScript. Integrated Laravel backend APIs for authentication, payments, transactions, and user accounts. Implemented modules including payment processing, transaction history, and account management.',
    image: '/projects/payment.jpg',
    tech: ['React.js', 'Laravel', 'JavaScript', 'HTML/CSS', 'Payment APIs'],
    liveUrl: '#contact',
    githubUrl: 'https://github.com/Amit998-bit',
    featured: true,
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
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
              MY WORK
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <TextScramble text="Featured" className="mr-2" />
              <span className="gradient-text animate-gradient">Projects</span>
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Here are some of my recent projects that showcase my skills and expertise
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              >
                <TiltCard className={`glass rounded-2xl overflow-hidden ${project.featured ? 'md:grid md:grid-cols-2' : ''
                  }`}>
                  {/* Project Image */}
                  <motion.div
                    className="relative h-64 md:h-full min-h-[300px] overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Background Image */}
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain opacity-60  group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Dark Overlay */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/60 transition duration-300"></div>

                    {/* Content Overlay */}
                    
                    <div className="absolute inset-0 flex items-center justify-center text-center p-6">
                      
                      <h4 className="text-xl font-semibold text-white">{project.title}</h4>
                    </div> <div className="w-16 h-16 mb-4 me-3 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
    <ArrowUpRight className="w-6 h-6 text-white" />
  </div>

                    {/* Hover Buttons */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 flex items-end justify-center p-6">
                      <div className="flex gap-4">
                        <Button size="sm" variant="secondary" asChild className="glass">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" asChild className="glass">
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      </div>
                    </div>
                  </motion.div>

                  {/* Project Info */}
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      {project.featured && (
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="glass border-border/50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <Button asChild size="sm" className="group">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          View Live
                          <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </Button>
                      <Button asChild variant="ghost" size="sm">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
