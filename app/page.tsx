'use client'

import { Suspense } from 'react'
import { ThreeBackground } from '@/components/three-background'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { Experience } from '@/components/sections/experience'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/footer'
import { LoadingScreen } from '@/components/loading-screen'
import { ScrollProgress } from '@/components/scroll-progress'
import { BackToTop } from '@/components/back-to-top'
import { CursorGlow } from '@/components/cursor-glow'
import { SectionDivider } from '@/components/section-divider'

export default function Home() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <main className="relative min-h-screen overflow-x-hidden">
        {/* Cursor Glow Effect */}
        <CursorGlow />
        
        {/* Scroll Progress */}
        <ScrollProgress />
        
        {/* 3D Background */}
        <ThreeBackground />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <div className="relative z-10">
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Contact />
          <Footer />
        </div>
        
        {/* Back to Top */}
        <BackToTop />
      </main>
    </Suspense>
  )
}
