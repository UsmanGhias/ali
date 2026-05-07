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
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-base text-muted-foreground font-medium"
              >
                👋 Hello, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
              >
                <span className="gradient-text">{settings.name}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-xl md:text-2xl lg:text-3xl font-medium text-foreground/80 min-h-[60px]"
              >
                <TypeAnimation
                  sequence={[
                    'Senior AI/ML Engineer',
                    2000,
                    'Machine Learning Engineer',
                    2000,
                    'Data Scientist',
                    2000,
                    'NLP & LLM Engineer',
                    2000,
                    'Computer Vision Engineer',
                    2000,
                    'MLOps Engineer',
                    2000,
                    'AI Automation Specialist',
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
              className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Senior AI/ML engineer focused on end-to-end model development, deployment, and intelligent automation.
              Experienced in data pipelines, predictive analytics, NLP, and computer vision for production systems.
            </motion.p>

            {/* Upwork Badge */}
            <UpworkBadge variant="hero" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                onClick={handleProjectsClick}
              >
                View Projects
                <ArrowDown className="ml-2 h-5 w-5" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-border bg-background hover:bg-accent/50 rounded-xl font-semibold transition-all duration-300"
              >
                Get in Touch
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">50+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">22+</div>
                <div className="text-sm text-muted-foreground mt-1">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">3+</div>
                <div className="text-sm text-muted-foreground mt-1">Years Experience</div>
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
              {/* Decorative gradient orbs */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-300"></div>

              {/* Main image container */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-border/50">
                <Image
                  src={settings.heroImage}
                  alt={settings.name}
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-xl"
              >
                <Database className="w-8 h-8 text-primary mb-2" />
                <div className="text-sm font-bold">AI/ML</div>
                <div className="text-xs text-muted-foreground">Expert</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -right-6 bottom-24 glass rounded-2xl p-4 shadow-xl"
              >
                <GraduationCap className="w-8 h-8 text-purple-500 mb-2" />
                <div className="text-sm font-bold">Student</div>
                <div className="text-xs text-muted-foreground">AI Engineer</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 