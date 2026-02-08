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
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">About Me</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Get to know more about my journey, skills, and passion for creating innovative solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Hello! I'm {userData.name}</h3>
              <p className="text-foreground/80 leading-relaxed mb-6">
                {userData.bio}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                I specialize in creating scalable web applications, custom Odoo solutions, 
                blockchain development, and 3D designing. My passion lies in solving complex problems through 
                innovative technology solutions that make a real impact.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-foreground/80">{userData.location}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-foreground/80">{userData.phoneSecondary}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-foreground/80">{userData.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="text-foreground/80">Available for projects</span>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/50">
              {/* Resume Last Updated */}
              {settings.resumeLastUpdated && (
                <div className="col-span-2">
                  <div className="flex items-center justify-center gap-2 bg-card border border-border rounded-lg p-3">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm text-foreground/70">Resume last updated:</span>
                    <span className="text-sm font-semibold">{new Date(settings.resumeLastUpdated as any).toLocaleDateString()}</span>
                  </div>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-5 h-5 text-accent" />
                <div>
                  <div className="font-semibold">MSSE @Quantic</div>
                  <div className="text-sm text-foreground/60">Current Student</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-accent" />
                <div>
                  <div className="font-semibold">PUCIT Graduate</div>
                  <div className="text-sm text-foreground/60">Software Engineering</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-accent" />
                <div>
                  <div className="font-semibold">Software Engineer</div>
                  <div className="text-sm text-foreground/60">Tech Startup</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Code className="w-5 h-5 text-accent" />
                <div>
                  <div className="font-semibold">Top Rated Odoo Expert</div>
                  <div className="text-sm text-foreground/60">91+ Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image & Stats */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative">
              <div className="relative w-80 h-80 mx-auto rounded-2xl overflow-hidden glow">
                <Image
                  src={settings.aboutImage}
                  alt="Muhammad Ali Khan - About"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-4 -left-4 bg-card border border-border rounded-lg p-4 shadow-lg">
                <Globe className="w-6 h-6 text-primary mb-2" />
                <div className="text-sm font-semibold">Full Stack</div>
                <div className="text-xs text-foreground/60">Developer</div>
              </div>
              
              <div className="absolute top-1/2 -right-4 bg-card border border-border rounded-lg p-4 shadow-lg">
                <Database className="w-6 h-6 text-accent mb-2" />
                <div className="text-sm font-semibold">Odoo Expert</div>
                <div className="text-xs text-foreground/60">91+ Projects</div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-4 shadow-lg">
                <Brain className="w-6 h-6 text-primary mb-2" />
                <div className="text-sm font-semibold">AI & ML</div>
                <div className="text-xs text-foreground/60">Enthusiast</div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4">
              {stats.slice(0, 4).map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center p-4 card hover:shadow-lg transition-shadow"
                >
                  <div className="text-2xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-foreground/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 