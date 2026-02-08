'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { TypeAnimation } from 'react-type-animation'
import { ArrowDown, Download, MessageCircle, Code, GraduationCap, Database, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useSettings } from '@/hooks/useSettings'
import { NeuronsBackground } from '../NeuronsBackground'
import { UpworkBadge } from '../UpworkBadge'

export function HeroSection() {
  const { settings, isLoading } = useSettings()

  if (isLoading || !settings) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-lg text-foreground/80"
              >
                Hi, I'm
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold gradient-text"
              >
                {settings.name}
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground/90 min-h-[80px]"
              >
                <TypeAnimation
                  sequence={[
                    'Full Stack Developer',
                    2000,
                    'Full Stack Developer',
                    2000,
                    'React Developer',
                    2000,
                    'Node.js Developer',
                    2000,
                    'Python Developer',
                    2000,
                    'Mobile App Developer',
                    2000,
                    'UI/UX Designer',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-lg text-foreground/70 max-w-2xl leading-relaxed"
            >
              Full Stack Developer & Software Engineer with expertise in web development, 
              modern frameworks, and building scalable applications. Passionate about creating 
              innovative solutions using cutting-edge technologies. 
              
            </motion.p>

            {/* Upwork Badge - Floating animated badge below description */}
            <UpworkBadge variant="hero" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 glow-hover"
                onClick={handleProjectsClick}
              >
                View Projects
                <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
              
              <Link
                href="#"
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 border border-border bg-background hover:bg-accent/10 rounded-lg font-semibold transition-all duration-300"
              >
                Visit Site
              </Link>
              
              <Link
                href="#"
                target="_blank"
                className="relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-green-500/50 group overflow-hidden"
              >
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                
                {/* Pulse animation ring */}
                <div className="absolute inset-0 rounded-lg bg-green-400 opacity-75 animate-ping"></div>
                <div className="absolute inset-0 rounded-lg bg-green-500 opacity-50"></div>
                
                {/* Content */}
                <div className="relative flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 animate-bounce" />
                  <span>WhatsApp</span>
                  <span title="Business Verified">
                    <CheckCircle2 className="h-5 w-5 text-white fill-blue-500" />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="space-y-4"
            >
              {/* Portfolio Last Updated Badge */}
              {settings.portfolioLastUpdated && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-4 py-2 text-sm font-medium"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-foreground/80">Portfolio updated</span>
                  <span className="text-primary font-semibold">
                    {new Date(settings.portfolioLastUpdated).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </motion.div>
              )}
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-border/50">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">50+</div>
                  <div className="text-sm text-foreground/60">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">20+</div>
                  <div className="text-sm text-foreground/60">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">3+</div>
                  <div className="text-sm text-foreground/60">Years Experience</div>
                </div>
              </div>

              {/* Inline Upwork Badge below statistics */}
              <div className="flex justify-center pt-4">
                <UpworkBadge variant="inline" />
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
              
              {/* Main image */}
              <div className="relative z-10 rounded-2xl overflow-hidden glow">
                <Image
                  src={settings.heroImage}
                  alt={settings.name}
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              
              {/* Floating badges - Only keeping the top two best ones */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -left-8 top-8 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <Database className="w-6 h-6 text-primary mb-2" />
                <div className="text-sm font-semibold">Full Stack</div>
                <div className="text-xs text-foreground/60">Expert</div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute -right-8 top-16 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <GraduationCap className="w-6 h-6 text-accent mb-2" />
                <div className="text-sm font-semibold">Software Engineer</div>
                <div className="text-xs text-foreground/60">Student</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 