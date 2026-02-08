'use client'

import { motion } from 'framer-motion'
import { caseStudies, additionalCaseStudies } from '@/lib/data'
import { 
  FileText, 
  Download, 
  Calendar, 
  Users, 
  Building,
  CheckCircle,
  ExternalLink,
  Briefcase
} from 'lucide-react'
import { NeuronsBackground } from '../NeuronsBackground'

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-20 bg-gradient-to-br from-background to-muted/20 relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-4">
            Case Studies
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore detailed case studies of my major projects, showcasing comprehensive solutions 
            for healthcare, automotive, and industrial sectors.
          </p>
        </div>

        {/* Main Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="group relative bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <a
                    href={study.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                    title="View Case Study"
                  >
                    <ExternalLink className="w-5 h-5 text-muted-foreground" />
                  </a>
                </div>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {study.subtitle}
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {study.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
                  Key Features
                </h4>
                <div className="space-y-2">
                  {study.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </div>
                  ))}
                  {study.features.length > 4 && (
                    <span className="text-xs text-muted-foreground">
                      +{study.features.length - 4} more features
                    </span>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Duration</span>
                  <span className="text-sm font-medium">{study.duration}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Team</span>
                  <span className="text-sm font-medium">{study.teamSize}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Client</span>
                  <span className="text-sm font-medium">{study.client}</span>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href={study.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                View Case Study
              </a>
            </div>
          ))}
        </div>

        {/* Additional Case Studies Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Additional Portfolios
            </h3>
            <p className="text-muted-foreground">
              Explore my specialized portfolios in WordPress, Shopify, and Odoo development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalCaseStudies.map((study) => (
              <div
                key={study.id}
                className="group bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
                    {study.category}
                  </span>
                </div>

                <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {study.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {study.subtitle}
                </p>
                <p className="text-xs text-foreground/70 mb-4 leading-relaxed">
                  {study.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {study.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/5 text-primary text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {study.technologies.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{study.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <a
                  href={study.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-muted hover:bg-muted/80 text-foreground py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-3 h-3" />
                  View Portfolio
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Interested in working together on a similar project?
          </p>
          <a
            href="https://wa.link/8soaqu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Let's Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  )
} 