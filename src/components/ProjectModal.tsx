 import React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, Calendar, Users, TrendingUp, Star, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react'
import { Project } from '@/types'

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background rounded-xl shadow-2xl z-[200]"
          >
            {/* Header */}
            <div className="relative border-b border-border/10 bg-gradient-to-r from-primary/5 to-accent/5">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-2 hover:bg-accent/20 rounded-full transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 pr-12">
                    <h2 className="text-2xl font-bold text-foreground mb-2">{project.title}</h2>
                    <p className="text-foreground/70 text-base leading-relaxed">{project.description}</p>
                  </div>
                </div>

                {/* Status & Links */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                      project.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      project.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {project.status.replace('-', ' ')}
                    </span>
                    {project.featured && (
                      <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-sm font-medium rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors text-sm font-medium"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 text-accent-foreground rounded-lg transition-colors text-sm font-medium"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Project Header */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                          <span className="text-xl font-bold text-white">
                            {project.title.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-foreground">{project.title}</h2>
                          <p className="text-foreground/60 text-sm uppercase tracking-wider">
                            {project.category.replace('-', ' ')}
                          </p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        project.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                      }`}>
                        {project.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Long Description */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Project Overview</h3>
                    <div className="prose prose-sm max-w-none text-foreground/80">
                      {project.longDescription.split('\n').map((paragraph, index) => (
                        <p key={index} className="mb-3 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Technologies Used */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenges & Solutions */}
                  {(project.challenges && project.challenges.length > 0) && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Key Challenges</h3>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-foreground/80">{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(project.solutions && project.solutions.length > 0) && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Solutions Implemented</h3>
                      <ul className="space-y-2">
                        {project.solutions.map((solution, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-foreground/80">{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Column - Project Details */}
                <div className="space-y-6">
                  {/* Project Info */}
                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Project Details</h3>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-foreground/60" />
                        <div>
                          <div className="font-medium text-foreground">Duration</div>
                          <div className="text-foreground/60">
                            {new Date(project.startDate).toLocaleDateString('en-US', { 
                              month: 'short',
                              year: 'numeric'
                            })}
                            {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric'
                            })}`}
                          </div>
                        </div>
                      </div>

                      {project.client && (
                        <div className="flex items-center gap-3">
                          <Users className="w-4 h-4 text-foreground/60" />
                          <div>
                            <div className="font-medium text-foreground">Client</div>
                            <div className="text-foreground/60">{project.client}</div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-4 h-4 text-foreground/60" />
                        <div>
                          <div className="font-medium text-foreground">Category</div>
                          <div className="text-foreground/60 capitalize">{project.category.replace('-', ' ')}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Metrics */}
                  {project.metrics && (
                    <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Project Impact</h3>
                      
                      <div className="space-y-3">
                        {project.metrics.users && (
                          <div className="flex justify-between items-center">
                            <span className="text-foreground/70 text-sm">Users</span>
                            <span className="font-semibold text-foreground">{project.metrics.users.toLocaleString()}</span>
                          </div>
                        )}
                        
                        {project.metrics.performance && (
                          <div className="flex justify-between items-center">
                            <span className="text-foreground/70 text-sm">Performance</span>
                            <span className="font-semibold text-foreground">{project.metrics.performance}</span>
                          </div>
                        )}
                        
                        {project.metrics.satisfaction && (
                          <div className="flex justify-between items-center">
                            <span className="text-foreground/70 text-sm">Satisfaction</span>
                            <div className="flex items-center gap-1">
                              <span className="font-semibold text-foreground">{project.metrics.satisfaction}</span>
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            </div>
                          </div>
                        )}
                        
                        {project.metrics.uptime && (
                          <div className="flex justify-between items-center">
                            <span className="text-foreground/70 text-sm">Uptime</span>
                            <span className="font-semibold text-foreground">{project.metrics.uptime}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Call to Action */}
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 text-center">
                    <h4 className="font-semibold text-foreground mb-2">Interested in Similar Work?</h4>
                    <p className="text-sm text-foreground/70 mb-3">Let's discuss your project requirements</p>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors text-sm font-medium"
                    >
                      Get In Touch
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
} 