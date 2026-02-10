'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Save, X } from 'lucide-react'
import { Project } from '@/types'
import dynamic from 'next/dynamic'

// Dynamically import the admin components
const SiteSettings = dynamic(() => import('@/components/admin/SiteSettings'), {
  ssr: false,
  loading: () => <div className="p-4">Loading Settings...</div>
})

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState('projects')

  // Simple authentication (in production, use proper auth)
  const handleAuth = () => {
    if (password === 'ali-raza533') {
      setIsAuthenticated(true)
      localStorage.setItem('admin-auth', 'true')
    } else {
      alert('Incorrect password')
    }
  }

  useEffect(() => {
    const auth = localStorage.getItem('admin-auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      const response = await fetch('/api/manage/projects')
      if (response.ok) {
        const data = await response.json()
        setProjects(data)
      }
    } catch (error) {
      console.error('Error loading projects:', error)
    }
  }

  const saveProject = async (project: Project) => {
    try {
      console.log('Saving project:', project)
      const response = await fetch('/api/manage/projects', {
        method: project._id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project)
      })

      if (response.ok) {
        const savedProject = await response.json()
        console.log('Project saved successfully:', savedProject)
        loadProjects()
        setIsEditing(false)
        setEditingProject(null)
      } else {
        const errorData = await response.json()
        console.error('Error response:', errorData)
        alert('Failed to save project: ' + (errorData.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Error saving project:', error)
      alert('Failed to save project. Please check the console for details.')
    }
  }

  const deleteProject = async (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        console.log('Attempting to delete project:', id)
        const response = await fetch(`/api/manage/projects?id=${id}`, {
          method: 'DELETE'
        })

        if (response.ok) {
          const result = await response.json()
          console.log('Delete successful:', result)
          loadProjects() // Reload projects after successful deletion
          alert('Project deleted successfully!')
        } else {
          const errorData = await response.json()
          console.error('Delete failed:', errorData)
          alert('Failed to delete project: ' + (errorData.error || 'Unknown error'))
        }
      } catch (error) {
        console.error('Error deleting project:', error)
        alert('Failed to delete project. Please check your connection and try again.')
      }
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="card p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
            />
            <button
              onClick={handleAuth}
              className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => {
              localStorage.removeItem('admin-auth')
              setIsAuthenticated(false)
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 ${activeTab === 'projects'
                ? 'border-b-2 border-primary text-primary'
                : 'text-foreground/70 hover:text-foreground'
              }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 ${activeTab === 'settings'
                ? 'border-b-2 border-primary text-primary'
                : 'text-foreground/70 hover:text-foreground'
              }`}
          >
            Site Settings
          </button>
        </div>

        {/* Projects Tab Content */}
        {activeTab === 'projects' && (
          <div>
            <div className="flex justify-end mb-6">
              <button
                onClick={() => {
                  setIsEditing(true)
                  setEditingProject({
                    title: '',
                    description: '',
                    longDescription: '',
                    category: 'web-development',
                    technologies: [],
                    images: [],
                    featured: false,
                    status: 'completed',
                    startDate: new Date(),
                  } as Project)
                }}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center space-x-2"
              >
                <Plus size={20} />
                <span>Add Project</span>
              </button>
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {projects.map((project) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setIsEditing(true)
                          setEditingProject(project)
                        }}
                        className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => project._id && deleteProject(project._id)}
                        className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${project.status === 'completed' ? 'bg-green-100 text-green-800' :
                        project.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                      }`}>
                      {project.status}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs ${project.featured ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600'
                      }`}>
                      {project.featured ? 'Featured' : 'Regular'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab Content */}
        {activeTab === 'settings' && <SiteSettings />}

        {/* Edit Modal */}
        {isEditing && editingProject && (
          <ProjectEditModal
            project={editingProject}
            onSave={saveProject}
            onClose={() => {
              setIsEditing(false)
              setEditingProject(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

interface ProjectEditModalProps {
  project: Project
  onSave: (project: Project) => void
  onClose: () => void
}

function ProjectEditModal({ project, onSave, onClose }: ProjectEditModalProps) {
  const [formData, setFormData] = useState(project)

  // Helper function to format date for input field
  const formatDateForInput = (date: Date | string): string => {
    if (typeof date === 'string') {
      return date.split('T')[0]
    }
    return date.toISOString().split('T')[0]
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Remove images from the save data
    const dataToSave = {
      ...formData,
      images: [] // Always empty since we're removing image functionality
    }
    onSave(dataToSave)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {project._id ? 'Edit Project' : 'Add New Project'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-accent rounded">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Project Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="ai-ml">AI & ML</option>
                <option value="data-science">Data Science</option>
                <option value="analytics">Analytics & BI</option>
                <option value="nlp">NLP & LLMs</option>
                <option value="computer-vision">Computer Vision</option>
                <option value="mlops">MLOps & Deployment</option>
                <option value="healthcare-ai">Healthcare AI</option>
                <option value="finance-ai">Financial AI</option>
                <option value="retail-ai">Retail AI</option>
                <option value="operations-ai">Operations AI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Short Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Detailed Description</label>
            <textarea
              value={formData.longDescription}
              onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
              rows={6}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Technologies (comma-separated)</label>
            <input
              type="text"
              value={formData.technologies.join(', ')}
              onChange={(e) => setFormData({ ...formData, technologies: e.target.value.split(', ').map(t => t.trim()) })}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              placeholder="Python, PyTorch, FastAPI, MLOps, etc."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Live URL (optional)</label>
              <input
                type="url"
                value={formData.liveUrl || ''}
                onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
                placeholder="https://example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL (optional)</label>
              <input
                type="url"
                value={formData.githubUrl || ''}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
                placeholder="https://github.com/username/repo"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Client (optional)</label>
            <input
              type="text"
              value={formData.client || ''}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              placeholder="Client or company name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Key Challenges (one per line)</label>
            <textarea
              value={formData.challenges?.join('\n') || ''}
              onChange={(e) => setFormData({ ...formData, challenges: e.target.value.split('\n').filter(c => c.trim()) })}
              rows={4}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              placeholder="Challenge 1&#10;Challenge 2&#10;Challenge 3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Solutions Implemented (one per line)</label>
            <textarea
              value={formData.solutions?.join('\n') || ''}
              onChange={(e) => setFormData({ ...formData, solutions: e.target.value.split('\n').filter(s => s.trim()) })}
              rows={4}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              placeholder="Solution 1&#10;Solution 2&#10;Solution 3"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="planned">Planned</option>
                <option value="on-hold">On Hold</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Start Date</label>
              <input
                type="date"
                value={formatDateForInput(formData.startDate)}
                onChange={(e) => setFormData({ ...formData, startDate: new Date(e.target.value) })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex items-center space-x-4 pt-8">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded border-border"
                />
                <span>Featured Project</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-border rounded-lg hover:bg-accent"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center space-x-2"
            >
              <Save size={20} />
              <span>Save Project</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
} 