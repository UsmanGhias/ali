/// <reference types="next" />
import { NextRequest } from 'next/server'
import { writeFile, mkdir, access } from 'fs/promises'
import { join } from 'path'

// New way to configure the route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    console.log('=== Image Upload Request Started ===')
    
    const formData = await request.formData()
    console.log('FormData keys:', Array.from(formData.keys()))
    
    // Get all form data entries for debugging
    const entries = Array.from(formData.entries())
    for (const [key, value] of entries) {
      if (value && typeof value === 'object' && 'name' in value && 'size' in value) {
        console.log(`FormData ${key}: File(${value.name}, ${value.size} bytes)`)
      } else {
        console.log(`FormData ${key}:`, value)
      }
    }
    
    const fileEntry = formData.get('file')
    const category = (formData.get('category') as string) || 'general'

    console.log('File entry type:', typeof fileEntry)
    console.log('File entry:', fileEntry)

    // Check if fileEntry is a File-like object
    if (!fileEntry || typeof fileEntry === 'string' || !('name' in fileEntry) || !('size' in fileEntry) || !('type' in fileEntry)) {
      console.log('No valid file provided. FileEntry:', fileEntry)
      return new Response(
        JSON.stringify({ error: 'No valid file uploaded' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    const file = fileEntry as File
    
    console.log('Parsed data:', { 
      fileName: file.name, 
      fileSize: file.size, 
      fileType: file.type,
      category
    })

    if (!file.name) {
      console.log('File has no name')
      return new Response(
        JSON.stringify({ error: 'Invalid file - no filename' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      console.log('Invalid file type:', file.type)
      return new Response(
        JSON.stringify({ error: `Invalid file type: ${file.type}. Only JPEG, PNG, WebP, and GIF are allowed.` }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      console.log('File too large:', file.size)
      return new Response(
        JSON.stringify({ error: 'File too large. Maximum size is 10MB.' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    console.log('File buffer created, size:', buffer.length)

    // Create directory if it doesn't exist
    const directory = join(process.cwd(), 'public/images', category)
    try {
      await access(directory)
      console.log('Directory exists:', directory)
    } catch {
      // Directory doesn't exist, create it
      await mkdir(directory, { recursive: true })
      console.log('Created directory:', directory)
    }

    // Generate unique filename
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 15)
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const uniqueFilename = `${timestamp}-${randomString}-${sanitizedName}`

    const filePath = join(directory, uniqueFilename)
    console.log('Writing file to:', filePath)
    
    await writeFile(filePath, buffer)
    console.log('File written successfully')

    // Return the URL path that can be used in the frontend
    const imageUrl = `/images/${category}/${uniqueFilename}`

    console.log('=== Upload successful ===')
    console.log('Final image URL:', imageUrl)

    return new Response(
      JSON.stringify({
        success: true,
        message: 'File uploaded successfully',
        filename: uniqueFilename,
        url: imageUrl,
        size: file.size,
        type: file.type
      }),
      { 
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  } catch (error) {
    console.error('=== Upload Error ===')
    console.error('Error uploading file:', error)
    console.error('Stack trace:', error instanceof Error ? error.stack : 'No stack trace')
    
    return new Response(
      JSON.stringify({ 
        error: 'Error uploading file',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
} 