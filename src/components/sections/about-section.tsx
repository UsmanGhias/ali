'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Calendar, Award, Users, Code, Coffee, GraduationCap, Globe, Database, Brain } from 'lucide-react'
import { userData, stats } from '@/lib/data'
import { useSettings } from '@/hooks/useSettings'
import { NeuronsBackground } from '../NeuronsBackground'

export function AboutSection() {
  const { settings, isLoading } = useSettings()

  if (isLoading || !settings) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0 opacity-30" />
      <div className="container mx-auto container-padding relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-section-title gradient-text mb-4"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Get to know more about my journey, skills, and passion for creating innovative solutions
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative mx-auto lg:mx-0 w-fit">
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border-2 border-border/50">
                <Image
                  src={settings.aboutImage}
                  alt="Ali Raza - About"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Floating Stats Cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-xl"
              >
                <Globe className="w-7 h-7 text-primary mb-2" />
                <div className="text-sm font-bold">ML Systems</div>
                <div className="text-xs text-muted-foreground">Engineer</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl"
              >
                <Brain className="w-7 h-7 text-purple-500 mb-2" />
                <div className="text-sm font-bold">AI & ML</div>
                <div className="text-xs text-muted-foreground">Enthusiast</div>
              </motion.div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.slice(0, 4).map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 card"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-bold">Hello! I'm {userData.name}</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {userData.bio}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in building AI/ML systems, from data pipelines and feature engineering to model deployment and monitoring.
                My passion lies in solving complex problems through intelligent automation and reliable decision support.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="flex items-center space-x-3 p-4 card">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium">{userData.location}</span>
              </div>
              <div className="flex items-center space-x-3 p-4 card">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium">{userData.phoneSecondary}</span>
              </div>
              <div className="flex items-center space-x-3 p-4 card">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium">{userData.email}</span>
              </div>
              <div className="flex items-center space-x-3 p-4 card">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-500" />
                </div>
                <span className="text-sm font-medium">Available for projects</span>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 p-4 card">
                <GraduationCap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-sm">BS Software Engineering</div>
                  <div className="text-xs text-muted-foreground">PUCIT Graduate</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 card">
                <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-sm">AI Research Project</div>
                  <div className="text-xs text-muted-foreground">Deep Learning Framework</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 card">
                <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-sm">Software Engineer</div>
                  <div className="text-xs text-muted-foreground">Tech Startup</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 card">
                <Code className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-sm">Top Rated Professional</div>
                  <div className="text-xs text-muted-foreground">100% Job Success</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 