import React from 'react'
import { Header } from '@/components/layout/header'
import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { ServicesSection } from '@/components/sections/services-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { ExperienceSection } from '@/components/sections/experience-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { CaseStudiesSection } from '@/components/sections/case-studies-section'
import { PartnershipsSection } from '@/components/sections/partnerships-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/layout/footer'
import { featuredProjects } from '@/lib/data'


export default async function HomePage() {
  // Fetch projects on the server side
  let projects = featuredProjects
  
  try {
    // Try to fetch from API during build time
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/projects`, {
      cache: 'no-store' // Always get fresh data
    })
    if (response.ok) {
      projects = await response.json()
    }
  } catch (error) {
    // Use fallback projects data
  }

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection initialProjects={projects} />
      <CaseStudiesSection />
      <PartnershipsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
} 