import { NextRequest } from 'next/server'
import { readFile, writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { Project } from '@/types'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const PROJECTS_FILE = join(process.cwd(), 'data', 'projects.json')

// Ensure data directory exists
const ensureDataDirectory = async () => {
  const dataDir = join(process.cwd(), 'data')
  try {
    await mkdir(dataDir, { recursive: true })
  } catch (error) {
    // Directory might already exist
  }
}

// Generate unique ID for new projects
const generateProjectId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

// Default projects if file doesn't exist
const getDefaultProjects = (): Project[] => []

export async function GET() {
  try {
    await ensureDataDirectory()
    const fileContent = await readFile(PROJECTS_FILE, 'utf-8')
    const projects = JSON.parse(fileContent)
    return new Response(JSON.stringify(projects), {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Error loading projects:', error)
    return new Response(JSON.stringify(getDefaultProjects()), {
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('POST request received for new project')
    await ensureDataDirectory()
    const project = await request.json()
    
    // Generate unique ID for new project
    const newProject = {
      ...project,
      _id: generateProjectId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    console.log('Creating new project:', newProject.title)
    
    let projects = []

    try {
      const fileContent = await readFile(PROJECTS_FILE, 'utf-8')
      projects = JSON.parse(fileContent)
    } catch (error) {
      console.log('Projects file not found, creating new one')
      // File might not exist yet
    }

    projects.push(newProject)
    await writeFile(PROJECTS_FILE, JSON.stringify(projects, null, 2))
    
    console.log('Project saved successfully with ID:', newProject._id)

    return new Response(JSON.stringify(newProject), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Error saving project:', error)
    return new Response(JSON.stringify({ 
      error: 'Failed to save project',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

export async function PUT(request: NextRequest) {
  try {
    console.log('PUT request received for project update')
    const updatedProject = await request.json()
    
    // Add updated timestamp
    updatedProject.updatedAt = new Date().toISOString()
    
    let projects = []

    try {
      const fileContent = await readFile(PROJECTS_FILE, 'utf-8')
      projects = JSON.parse(fileContent)
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Projects file not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const index = projects.findIndex((p: Project) => p._id === updatedProject._id)
    if (index === -1) {
      return new Response(JSON.stringify({ error: 'Project not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    projects[index] = updatedProject
    await writeFile(PROJECTS_FILE, JSON.stringify(projects, null, 2))
    
    console.log('Project updated successfully:', updatedProject._id)

    return new Response(JSON.stringify(updatedProject), {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Error updating project:', error)
    return new Response(JSON.stringify({ 
      error: 'Failed to update project',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    console.log('DELETE request received')
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    console.log('DELETE request for project ID:', id)

    if (!id) {
      console.error('DELETE request missing project ID')
      return new Response(JSON.stringify({ error: 'Project ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    let projects = []
    try {
      const fileContent = await readFile(PROJECTS_FILE, 'utf-8')
      projects = JSON.parse(fileContent)
      console.log('Loaded projects for deletion, total count:', projects.length)
    } catch (error) {
      console.error('Error reading projects file for deletion:', error)
      return new Response(JSON.stringify({ error: 'Projects file not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const originalLength = projects.length
    const filteredProjects = projects.filter((p: Project) => p._id !== id)
    
    if (filteredProjects.length === originalLength) {
      console.error('Project not found for deletion:', id)
      return new Response(JSON.stringify({ error: 'Project not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    await writeFile(PROJECTS_FILE, JSON.stringify(filteredProjects, null, 2))
    console.log('Project deleted successfully:', id, 'New count:', filteredProjects.length)

    return new Response(JSON.stringify({ 
      message: 'Project deleted successfully',
      deletedId: id,
      remainingCount: filteredProjects.length
    }), {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Error deleting project:', error)
    return new Response(JSON.stringify({ 
      error: 'Failed to delete project',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
} 