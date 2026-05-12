'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { TypeAnimation } from 'react-type-animation'
import { ArrowDown, Download, MessageCircle, Code, GraduationCap, Database, CheckCircle2, Sparkles } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSettings } from '@/hooks/useSettings'
import { NeuronsBackground } from '../NeuronsBackground'
import { UpworkBadge } from '../UpworkBadge'

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
}

const floatingAnimation = {
  y: [0, -20, 0],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

const rotateAnimation = {
  rotate: [0, 360],
  transition: {
    duration: 20,
    repeat: Infinity,
    ease: "linear"
  }
}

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

      {/* Animated background shapes */}
      <motion.div
        animate={floatingAnimation}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          transition: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-primary/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto container-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Welcome to my portfolio</span>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-base text-muted-foreground font-medium"
              >
                👋 Hello, I'm
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
              >
                <motion.span
                  className="gradient-text inline-block"
                  initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  {settings.name}
                </motion.span>
              </motion.h1>

              <motion.div
                variants={itemVariants}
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
              variants={itemVariants}
              className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Senior AI/ML engineer focused on end-to-end model development, deployment, and intelligent automation.
              Experienced in data pipelines, predictive analytics, NLP, and computer vision for production systems.
            </motion.p>

            {/* Upwork Badge */}
            <motion.div variants={itemVariants}>
              <UpworkBadge variant="hero" />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                  onClick={handleProjectsClick}
                >
                  View Projects
                  <ArrowDown className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-border bg-background hover:bg-accent/50 rounded-xl font-semibold transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {[
                { value: '50+', label: 'Projects' },
                { value: '22+', label: 'Happy Clients' },
                { value: '3+', label: 'Years Experience' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ scale: 1.1, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="text-3xl md:text-4xl font-bold gradient-text"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 1.2 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              type: "spring",
              stiffness: 80
            }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Animated decorative gradient orbs */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -left-8 w-32 h-32 bg-primary/30 rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"
              />

              {/* Rotating ring decoration */}
              <motion.div
                animate={rotateAnimation}
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                style={{ borderRadius: '50%' }}
              />

              {/* Main image container with enhanced reveal */}
              <motion.div
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-border/50"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(147, 51, 234, 0.3)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                >
                  <Image
                    src={settings.heroImage}
                    alt={settings.name}
                    width={500}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </motion.div>
              </motion.div>

              {/* Floating badges with enhanced animations */}
              <motion.div
                initial={{ opacity: 0, x: -50, rotate: -10 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-xl cursor-pointer"
                >
                  <Database className="w-8 h-8 text-primary mb-2" />
                  <div className="text-sm font-bold">AI/ML</div>
                  <div className="text-xs text-muted-foreground">Expert</div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50, rotate: 10 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ delay: 1.2, type: "spring" }}
              >
                <motion.div
                  animate={{
                    y: [0, 10, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  className="absolute -right-6 bottom-24 glass rounded-2xl p-4 shadow-xl cursor-pointer"
                >
                  <GraduationCap className="w-8 h-8 text-purple-500 mb-2" />
                  <div className="text-sm font-bold">Student</div>
                  <div className="text-xs text-muted-foreground">AI Engineer</div>
                </motion.div>
              </motion.div>

              {/* Additional floating icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: "spring" }}
              >
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="absolute top-1/2 -right-8 glass rounded-2xl p-4 shadow-xl cursor-pointer"
                >
                  <Code className="w-8 h-8 text-blue-500 mb-2" />
                  <div className="text-sm font-bold">Code</div>
                  <div className="text-xs text-muted-foreground">Quality</div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 