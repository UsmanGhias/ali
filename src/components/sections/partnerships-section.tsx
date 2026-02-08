'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Heart, 
  TrendingUp, 
  Shield, 
  ArrowRight, 
  CheckCircle,
  Star,
  Timer
} from 'lucide-react'
import { NeuronsBackground } from '../NeuronsBackground'

const partnershipModels = [
  {
    title: 'Senior Full Stack Developer',
    description: 'Looking for opportunities to build scalable web applications with modern technologies.',
    features: [
      'React.js, Next.js, Node.js',
      'Python, Django, FastAPI',
      'PostgreSQL, MongoDB',
      'AWS, Docker, Kubernetes'
    ],
    duration: '4.5+ years',
    investment: 'Immediate',
    impact: 'Ready to contribute to enterprise-level projects'
  },
  {
    title: 'Senior Odoo Developer',
    description: 'Expert in Odoo ERP customization and implementation for business transformation.',
    features: [
      'Odoo Framework & Modules',
      'Python, XML, JavaScript',
      'PostgreSQL, API Integration',
      'Business Process Analysis'
    ],
    duration: '4.5+ years',
    investment: 'Immediate',
    impact: 'Delivered 86+ successful Odoo projects'
  },
  {
    title: 'DevOps Engineer',
    description: 'Passionate about automation, CI/CD, and cloud infrastructure management.',
    features: [
      'AWS, Azure, Google Cloud',
      'Docker, Kubernetes, Jenkins',
      'Terraform, Ansible',
      'Monitoring & Security'
    ],
    duration: '3+ years',
    investment: 'Immediate',
    impact: 'Reduced deployment time by 70%'
  },
  {
    title: 'AI/ML Engineer',
    description: 'Eager to work on cutting-edge AI solutions and machine learning projects.',
    features: [
      'Python, TensorFlow, PyTorch',
      'Computer Vision, NLP',
      'Data Science, Analytics',
      'Model Deployment & MLOps'
    ],
    duration: '3+ years',
    investment: 'Immediate',
    impact: 'Built AI systems for 10+ clients'
  }
]

const partnershipBenefits = [
  {
    icon: Timer,
    title: 'Goal-Oriented',
    description: 'Focused on delivering results and exceeding expectations in every project.'
  },
  {
    icon: TrendingUp,
    title: 'Fast Learner',
    description: 'Quick to adapt to new technologies and methodologies.'
  },
  {
    icon: Star,
    title: 'Team Player',
    description: 'Excellent collaboration skills and experience leading development teams.'
  },
  {
    icon: CheckCircle,
    title: 'Proven Track Record',
    description: '155+ projects delivered with 99% client satisfaction rate.'
  }
]

const partnershipProcess = [
  {
    step: '01',
    title: 'Join High-Growth Company',
    description: 'Looking for opportunities in innovative companies with strong growth potential.'
  },
  {
    step: '02',
    title: 'Technical Leadership',
    description: 'Aspiring to lead technical teams and mentor junior developers.'
  },
  {
    step: '03',
    title: 'Innovation & Impact',
    description: 'Want to work on products that make a real difference in people\'s lives.'
  },
  {
    step: '04',
    title: 'Global Collaboration',
    description: 'Excited to work with international teams on large-scale projects.'
  }
]

export function PartnershipsSection() {
  return (
    <section id="hire-me" className="section-padding bg-background relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">
            Hire Me
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto mb-8">
            I'm actively seeking exciting opportunities with high-growth companies. Ready to bring my expertise in full-stack development, Odoo, DevOps, and AI to your team.
          </p>
          <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Heart className="w-6 h-6" />
              <span className="text-xl font-semibold">Ready to Make an Impact</span>
            </div>
            <p className="text-sm opacity-90">
              Available immediately for full-time positions. Open to remote, hybrid, or on-site opportunities worldwide.
            </p>
          </div>
        </div>

        {/* Partnership Models */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {partnershipModels.map((model, index) => (
            <div 
              key={model.title}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{model.title}</h3>
                    <p className="text-foreground/70">{model.description}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold mb-2">Key Skills:</h4>
                    <ul className="space-y-1">
                      {model.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-foreground/70">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between text-sm">
                    <div>
                      <span className="font-medium">Experience:</span>
                      <p className="text-foreground/70">{model.duration}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">Availability:</span>
                      <div className="text-sm text-foreground/60">
                        {model.investment}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700">{model.impact}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    window.open('https://wa.link/8soaqu', '_blank')
                  }}
                  className="w-full mt-4 bg-gradient-to-r from-primary to-accent text-primary-foreground py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <span>Get My Resume</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Benefits */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">Why Hire Me?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={benefit.title}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-sm text-foreground/70">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Partnership Process */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12">My Career Goals</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipProcess.map((step, index) => (
              <div
                key={step.step}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                    {step.step}
                  </div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm text-foreground/70">{step.description}</p>
                </div>
                {index < partnershipProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent -translate-x-6"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center card p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <h3 className="text-2xl font-bold mb-4">Ready to Hire Me?</h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Let's discuss how I can contribute to your team's success. I'm excited to bring my skills, 
            experience, and passion to your next big project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                window.open('https://wa.link/8soaqu', '_blank')
              }}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-3 px-8 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Schedule Interview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                window.open('https://wa.link/8soaqu', '_blank')
              }}
              className="border border-primary/30 text-foreground py-3 px-8 rounded-lg font-medium hover:bg-primary/5 transition-all duration-300"
            >
              Request Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  )
} 