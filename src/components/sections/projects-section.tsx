'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Calendar, Users, TrendingUp, Star, Award, Clock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { fetchProjects } from '@/lib/data'
import { Project, ProjectCategory } from '@/types'
import ProjectModal from '@/components/ProjectModal'
import { NeuronsBackground } from '../NeuronsBackground'

const categories: { value: ProjectCategory | 'all', label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'ai-ml', label: 'AI & Machine Learning' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'analytics', label: 'Analytics & BI' },
  { value: 'nlp', label: 'NLP & LLMs' },
  { value: 'computer-vision', label: 'Computer Vision' },
  { value: 'mlops', label: 'MLOps & Deployment' },
  { value: 'healthcare-ai', label: 'Healthcare AI' },
  { value: 'finance-ai', label: 'Financial AI' },
  { value: 'retail-ai', label: 'Retail AI' },
  { value: 'operations-ai', label: 'Operations AI' }
]

interface ProjectsSectionProps {
  initialProjects?: Project[]
}

export function ProjectsSection({ initialProjects = [] }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [loading, setLoading] = useState(!initialProjects.length)
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch projects on component mount only if no initial projects provided
  useEffect(() => {
    if (initialProjects.length > 0) {
      setProjects(initialProjects)
      setLoading(false)
      return
    }

    const loadProjects = async () => {
      try {
        setLoading(true)
        const fetchedProjects = await fetchProjects()
        setProjects(fetchedProjects)
      } catch (error) {
        console.error('Error loading projects:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [initialProjects])

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
    const matchesSearch = searchQuery === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (project.client && project.client.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesSearch
  })

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  if (loading) {
    return (
      <section id="projects" className="section-padding relative overflow-hidden">
        <NeuronsBackground className="absolute inset-0 z-0" />
        <div className="container mx-auto container-padding relative z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-foreground/70">Loading projects...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">Featured Projects</h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            Explore AI and ML projects across industries. Each engagement focuses on measurable impact, robust pipelines, and production delivery.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category.value
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background hover:bg-accent/10 text-foreground/70 hover:text-foreground'
                }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search projects by title, description, technologies, or client..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/40">
              🔍
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project._id || project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="image-card bg-card border border-border/50 shadow-lg"
                onClick={() => handleProjectClick(project)}
              >
                {/* Project Image/Visual */}
                <div className="relative h-64 bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/20 overflow-hidden">
                  {project.images && project.images.length > 0 ? (
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-xl">
                          <span className="text-3xl font-bold text-white">
                            {project.title.charAt(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="image-card-overlay flex items-end p-6">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex gap-2 mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                          project.status === 'completed'
                            ? 'bg-green-500/90 text-white'
                            : project.status === 'in-progress'
                            ? 'bg-yellow-500/90 text-white'
                            : 'bg-gray-500/90 text-white'
                        }`}>
                          {project.status.replace('-', ' ')}
                        </span>
                        {project.featured && (
                          <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm text-white text-xs rounded-full font-semibold">
                            ⭐ Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/90 line-clamp-2 mb-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-lg font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-lg font-medium">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-full">
                    <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                      {project.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                {/* Project Meta Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    {project.client && (
                      <span className="flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        {project.client}
                      </span>
                    )}
                    <span className="text-xs font-medium">
                      {new Date(project.startDate).getFullYear()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center text-foreground/60 py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p>Try selecting a different category to see more projects.</p>
          </div>
        )}

        {/* Project Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text flex items-center justify-center gap-2">
              <Award className="w-8 h-8 text-primary" />
              {projects.length}+
            </div>
            <div className="text-sm text-foreground/60 font-medium">Total Projects</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text flex items-center justify-center gap-2">
              <TrendingUp className="w-8 h-8 text-green-500" />
              {projects.filter(p => p.status === 'completed').length}
            </div>
            <div className="text-sm text-foreground/60 font-medium">Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text flex items-center justify-center gap-2">
              <Star className="w-8 h-8 text-yellow-500" />
              {projects.filter(p => p.featured).length}
            </div>
            <div className="text-sm text-foreground/60 font-medium">Featured</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text flex items-center justify-center gap-2">
              <Clock className="w-8 h-8 text-blue-500" />
              {new Set(projects.flatMap(p => p.technologies)).size}
            </div>
            <div className="text-sm text-foreground/60 font-medium">Technologies</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Start Your Project?</h3>
            <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
              Let's collaborate to bring your ideas to life with cutting-edge technology and innovative solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors font-medium"
              >
                Start a Project
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-accent hover:bg-accent/80 text-accent-foreground rounded-lg transition-colors font-medium"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedProject(null)
        }}
      />
    </section>
  )
} 