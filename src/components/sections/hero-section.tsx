'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { TypeAnimation } from 'react-type-animation'
import { ArrowDown, Download, MessageCircle, Code, GraduationCap, Database, CheckCircle2, Sparkles } from 'lucide-react'
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion'
import { useSettings } from '@/hooks/useSettings'
import { NeuronsBackground } from '../NeuronsBackground'
import { UpworkBadge } from '../UpworkBadge'

// Advanced Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
      mass: 0.8
    }
  }
}

// Character stagger animation for text
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.5,
    }
  }
}

const characterVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90,
    filter: "blur(10px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20
    }
  }
}

const floatingAnimation = {
  y: [0, -20, 0],
  rotate: [0, 5, 0],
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

const scaleAnimation = {
  scale: [1, 1.1, 1],
  opacity: [0.5, 0.8, 0.5],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

export function HeroSection() {
  const { settings, isLoading } = useSettings()
  const sectionRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Scroll-based animations - must be called before any conditional returns
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const yNegative = useTransform(scrollYProgress, [0, 1], [0, -150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  // Smooth spring animations
  const springConfig = { stiffness: 150, damping: 30, mass: 0.5 }
  const smoothY = useSpring(y, springConfig)
  const smoothOpacity = useSpring(opacity, springConfig)
  const smoothScale = useSpring(scale, springConfig)

  // Mouse tracking for magnetic effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 20,
          y: (e.clientY - rect.top - rect.height / 2) / 20
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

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
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden"
    >
      <NeuronsBackground className="absolute inset-0 z-0" />

      {/* Enhanced animated background gradients with parallax */}
      <motion.div
        style={{
          y: smoothY,
          opacity: smoothOpacity,
        }}
        animate={floatingAnimation}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl"
      />
      <motion.div
        style={{
          y: yNegative,
        }}
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
          transition: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-primary/20 rounded-full blur-3xl"
      />

      {/* Additional ambient orbs */}
      <motion.div
        animate={scaleAnimation}
        className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }
        }}
        className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
      />

      {/* Cursor follower gradient effect */}
      <motion.div
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        className="container mx-auto container-padding relative z-10"
        style={{
          y: smoothY,
          opacity: smoothOpacity,
          scale: smoothScale,
        }}
      >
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
                whileHover={{ scale: 1.05, x: 5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium backdrop-blur-sm"
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                </motion.div>
                <span className="text-muted-foreground">Welcome to my portfolio</span>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-base text-muted-foreground font-medium"
              >
                👋 Hello, I'm
              </motion.p>

              <motion.h1
                variants={textContainerVariants}
                initial="hidden"
                animate="visible"
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
              >
                <motion.span className="gradient-text inline-block">
                  {settings.name.split('').map((char, index) => (
                    <motion.span
                      key={`${char}-${index}`}
                      variants={characterVariants}
                      className="inline-block"
                      style={{ display: 'inline-block' }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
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
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                  onClick={handleProjectsClick}
                >
                  <motion.span
                    className="inline-block"
                    whileHover={{ x: -3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    View Projects
                  </motion.span>
                  <motion.div
                    className="ml-2"
                    animate={{
                      y: [0, 3, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <ArrowDown className="h-5 w-5" />
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  borderColor: "rgba(147, 51, 234, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-border bg-background hover:bg-accent/50 rounded-xl font-semibold transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats with enhanced animations */}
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
                  className="text-center relative"
                  whileHover={{
                    scale: 1.1,
                    y: -8,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {/* Animated background glow on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-2xl blur-xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                  />

                  <motion.div className="relative">
                    <motion.div
                      className="text-3xl md:text-4xl font-bold gradient-text"
                      initial={{ opacity: 0, scale: 0, rotateY: -180 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{
                        delay: 1.2 + index * 0.15,
                        type: "spring",
                        stiffness: 200,
                        damping: 20
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <motion.div
                      className="text-sm text-muted-foreground mt-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.4 + index * 0.15 }}
                    >
                      {stat.label}
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image with advanced animations */}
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
              {/* Enhanced decorative gradient orbs with more dynamics */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.6, 0.2],
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -left-8 w-32 h-32 bg-primary/40 rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.15, 0.5, 0.15],
                  rotate: [0, -90, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute top-1/2 -left-12 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl"
              />

              {/* Multiple rotating rings with different speeds */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                style={{ borderRadius: '50%' }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-2 rounded-full border border-dotted border-purple-500/20"
                style={{ borderRadius: '50%' }}
              />

              {/* Main image container with clip-path reveal animation */}
              <motion.div
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-border/50"
                initial={{
                  clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)"
                }}
                animate={{
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.6,
                  ease: [0.6, 0.05, 0.01, 0.9]
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 30px 60px -15px rgba(147, 51, 234, 0.4)",
                  rotateY: 5,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
              >
                <motion.div
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.7,
                    ease: [0.6, 0.05, 0.01, 0.9]
                  }}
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

                {/* Scanning line effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
                  initial={{ y: "-100%" }}
                  animate={{ y: "200%" }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 2
                  }}
                />
              </motion.div>

              {/* Floating badges with magnetic and 3D effects */}
              <motion.div
                initial={{ opacity: 0, x: -50, rotate: -15, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                transition={{
                  delay: 1.2,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, 8, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{
                    scale: 1.15,
                    rotate: 8,
                    z: 50,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-2xl cursor-pointer border border-primary/20"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <Database className="w-8 h-8 text-primary mb-2" />
                  </motion.div>
                  <div className="text-sm font-bold">AI/ML</div>
                  <div className="text-xs text-muted-foreground">Expert</div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50, rotate: 15, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                transition={{
                  delay: 1.4,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
              >
                <motion.div
                  animate={{
                    y: [0, 12, 0],
                    rotate: [0, -8, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  whileHover={{
                    scale: 1.15,
                    rotate: -8,
                    z: 50,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="absolute -right-6 bottom-24 glass rounded-2xl p-4 shadow-2xl cursor-pointer border border-purple-500/20"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <motion.div
                    animate={{
                      rotateY: [0, 360],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <GraduationCap className="w-8 h-8 text-purple-500 mb-2" />
                  </motion.div>
                  <div className="text-sm font-bold">Student</div>
                  <div className="text-xs text-muted-foreground">AI Engineer</div>
                </motion.div>
              </motion.div>

              {/* Additional floating badge with pulse effect */}
              <motion.div
                initial={{ opacity: 0, scale: 0, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay: 1.6,
                  type: "spring",
                  stiffness: 150,
                  damping: 15
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -18, 0],
                    rotate: [0, 12, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  whileHover={{
                    scale: 1.15,
                    rotate: 12,
                    z: 50,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="absolute top-1/2 -right-8 glass rounded-2xl p-4 shadow-2xl cursor-pointer border border-blue-500/20"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Code className="w-8 h-8 text-blue-500 mb-2" />
                  </motion.div>
                  <div className="text-sm font-bold">Code</div>
                  <div className="text-xs text-muted-foreground">Quality</div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
} 