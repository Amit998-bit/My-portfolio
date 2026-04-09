'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const socialLinks = [
  { icon: Github, href: 'https://github.com/amitkumar', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/amitkumar', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:amit.kumar@example.com', label: 'Email' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Copyright */}
            <div className="text-center md:text-left">
              <motion.a
                href="#"
                className="text-2xl font-bold gradient-text animate-gradient inline-block mb-2"
                whileHover={{ scale: 1.05 }}
              >
                Amit Kumar
              </motion.a>
              <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1">
                © {currentYear} Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> All rights reserved.
              </p>
            </div>

            {/* Quick Links */}
            <nav className="flex items-center gap-6">
              {['About', 'Projects', 'Experience', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
